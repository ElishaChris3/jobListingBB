# backend/routes/job_routes.py
from flask import Blueprint, request, jsonify
from db import db
from models.job import Job

job_routes = Blueprint("job_routes", __name__)

# CREATE a job
@job_routes.route("/jobs", methods=["POST"])
def create_job():
    data = request.get_json()
    if not data.get("title") or not data.get("company") or not data.get("location"):
        return jsonify({"error": "Title, company, and location are required"}), 400
    
    job = Job(
        title=data["title"],
        company=data["company"],
        location=data["location"],
        job_type=data.get("job_type", "Full-time"),
        tags=",".join(data.get("tags", [])) if isinstance(data.get("tags"), list) else data.get("tags", "")
    )
    db.session.add(job)
    db.session.commit()
    return jsonify(job.to_dict()), 201


# READ all jobs (with filters)
@job_routes.route("/jobs", methods=["GET"])
def get_jobs():
    query = Job.query

    job_type = request.args.get("job_type")
    location = request.args.get("location")
    tag = request.args.get("tag")
    sort = request.args.get("sort")

    if job_type:
        query = query.filter(Job.job_type.ilike(f"%{job_type}%"))
    if location:
        query = query.filter(Job.location.ilike(f"%{location}%"))
    if tag:
        query = query.filter(Job.tags.ilike(f"%{tag}%"))
    if sort == "posting_date_desc":
        query = query.order_by(Job.posting_date.desc())
    else:
        query = query.order_by(Job.posting_date.asc())

    jobs = query.all()
    return jsonify([job.to_dict() for job in jobs])


# READ one job by ID
@job_routes.route("/jobs/<int:job_id>", methods=["GET"])
def get_job(job_id):
    job = Job.query.get(job_id)
    if not job:
        return jsonify({"error": "Job not found"}), 404
    return jsonify(job.to_dict())


# UPDATE a job
@job_routes.route("/jobs/<int:job_id>", methods=["PUT"])
def update_job(job_id):
    job = Job.query.get(job_id)
    if not job:
        return jsonify({"error": "Job not found"}), 404
    
    data = request.get_json()
    job.title = data.get("title", job.title)
    job.company = data.get("company", job.company)
    job.location = data.get("location", job.location)
    job.job_type = data.get("job_type", job.job_type)
    if "tags" in data:
       job.tags = (
        ",".join(data["tags"]) if isinstance(data["tags"], list) else data["tags"]
    )
    
    db.session.commit()
    return jsonify(job.to_dict())


# DELETE a job
@job_routes.route("/jobs/<int:job_id>", methods=["DELETE"])
def delete_job(job_id):
    job = Job.query.get(job_id)
    if not job:
        return jsonify({"error": "Job not found"}), 404
    db.session.delete(job)
    db.session.commit()
    return jsonify({"message": "Job deleted"})
