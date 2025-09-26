import React from "react";
import './jobcard.css';

const JobCard = ({ job, onEdit, onDelete }) => {


  // Highlight certain job types or tags
  // const getTagClass = (tag) => {
  //   const highlightTags = ['Life', 'Pensions', 'Property & Casualty', 'Senior', 'Lead', 'Manager'];
  //   return highlightTags.includes(tag.trim()) ? 'job-tag highlight' : 'job-tag';
  // };

  return (
    <div className="job-card">
      <div className="job-header">
        <div className="job-left">
          <div className="job-info">
            <h2 className="job-title">{job.title}</h2>
            <p className="job-meta">
              <strong>{job.company}</strong> – {job.location} <span className="job-type">({job.job_type})</span>
            </p>
            <p className="job-date">
              Posted on: {new Date(job.posting_date).toLocaleDateString()}
            </p>
            <div className="job-tags">
              {job.tags.map((tag, i) => (
                <span key={i} className="job-tag">
                  {tag.trim()}
                </span>
              ))}
            </div>
          </div>
        </div>
        
        <div className="job-right">
          <div className="job-actions">
            <button className="edit-btn" onClick={() => onEdit(job)}>
              ✏️ Edit
            </button>
            <button className="delete-btn" onClick={() => onDelete(job.id)}>
              🗑️ Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobCard;