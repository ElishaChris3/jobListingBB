import { useState, useEffect } from "react";
import { getJobs, addJob, updateJob, deleteJob } from "./services/api";
import JobCard from "./components/jobcard/JobCard";
import Filters from "./components/filters/Filters";
import "./index.css";
import Navbar from "./components/navbar/Navbar";
import JobForm from "./components/jobForm/JobForm";
import Modal from "./components/modal";

function App() {
  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [editingJob, setEditingJob] = useState(null);
  const [filters, setFilters] = useState({});
  const [showModal, setShowModal] = useState(false);

  const fetchJobs = async () => {
    try {
      const res = await getJobs();
      setJobs(res.data);
      setFilteredJobs(res.data);
    } catch (err) {
      console.error("Fetch error", err);
    }
  };

  useEffect(() => {
    fetchJobs();
  }, []);

  useEffect(() => {
    let data = jobs;

    if (filters.keyword) {
      const keyword = filters.keyword.toLowerCase();
      data = data.filter(
        (job) =>
          job.company.toLowerCase().includes(keyword) ||
          job.title.toLowerCase().includes(keyword)
      );
    }

    if (filters.job_type) {
      data = data.filter((job) => job.job_type === filters.job_type);
    }

    if (filters.sort === "date_desc") {
      data = [...data].sort(
        (a, b) => new Date(b.posting_date) - new Date(a.posting_date)
      );
    } else if (filters.sort === "date_asc") {
      data = [...data].sort(
        (a, b) => new Date(a.posting_date) - new Date(b.posting_date)
      );
    }

    setFilteredJobs(data);
  }, [filters, jobs]);

  const handleFormSubmit = async (jobData) => {
    if (editingJob) {
      await updateJob(editingJob.id, jobData);
    } else {
      await addJob(jobData);
    }

    fetchJobs();
    setShowModal(false);
    setEditingJob(null);
  };

  return (
    <div className="app">
      <Navbar onPostClick={() => {
        setEditingJob(null); // Ensure fresh form for new job
        setShowModal(true);
      }} />

      <Filters filters={filters} setFilters={setFilters} />

      

      <div className="job-header">
        <h1>Posted Jobs</h1>
      </div>
      <div className="job-list">
        {filteredJobs.map((job) => (
          <JobCard
            key={job.id}
            job={job}
            onEdit={(job) => {
              setEditingJob(job);
              setShowModal(true);
            }}
            onDelete={async (id) => {
              if (window.confirm("Delete this job?")) {
                await deleteJob(id);
                fetchJobs();
              }
            }}
          />
        ))}
      </div>

      {showModal && (
        <Modal onClose={() => {
          setShowModal(false);
          setEditingJob(null); // Clear editing state on modal close
        }}>
          <JobForm
            onSubmit={handleFormSubmit}
            editingJob={editingJob}
            setEditingJob={setEditingJob}
            onClose={() => setShowModal(false)}
          />
        </Modal>
      )}
    </div>
  );
}

export default App;
