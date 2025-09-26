# backend/scraper.py
from selenium import webdriver
from selenium.webdriver.common.by import By
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.support.ui import WebDriverWait
from selenium.webdriver.support import expected_conditions as EC

from flask import Flask
from db import db
from models.job import Job

import os

# --- Setup Flask App for DB Access ---
app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv("DATABASE_URL", "postgresql://postgres:postgress@localhost:5432/jobdb")
app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
db.init_app(app)

def run_scraper():
    print("🚀 Scraper started...")

    service = Service(executable_path=r"C:\Users\elish\Downloads\chromedriver-win64\chromedriver-win64\chromedriver.exe")
    options = webdriver.ChromeOptions()
    options.add_argument("--headless")
    driver = webdriver.Chrome(service=service, options=options)

    url = "https://www.actuarylist.com/"
    driver.get(url)

    wait = WebDriverWait(driver, 10)
    job_cards = wait.until(EC.presence_of_all_elements_located((By.CLASS_NAME, 'Job_job-card__YgDAV')))

    with app.app_context():
        for card in job_cards[:10]:
            try:
                title = card.find_element(By.CLASS_NAME, 'Job_job-card__position__ic1rc').text
                company = card.find_element(By.CLASS_NAME, 'Job_job-card__company__7T9qY').text
                location = card.find_element(By.CLASS_NAME, 'Job_job-card__country__GRVhK').text
                job_type = "Full-time"
                tags = "developer,actuary"

                if not title or not company:
                    print(f"⏭️ Skipped: title={title}, company={company}")
                    continue

                # Check if job already exists (optional)
                existing = Job.query.filter_by(title=title, company=company, location=location).first()
                if existing:
                    print(f"🔁 Already exists: {title} at {company}")
                    continue

                job = Job(
                    title=title,
                    company=company,
                    location=location,
                    job_type=job_type,
                    tags=tags
                )

                db.session.add(job)
                db.session.commit()

                print("✅ Added to DB:", job.to_dict())

            except Exception as e:
                print("⚠️ Error:", e)

    driver.quit()
    print("✅ Scraper finished.")

if __name__ == "__main__":
    run_scraper()
