import React, { useState, useEffect } from 'react'
import './jobform.css'

const JobForm = ({ onSubmit, editingJob, setEditingJob, onClose }) => {

    const [formData, setFormData] = useState({
        title: "",
        company: "",
        location: "",
        job_type: "",
        tags: "",
      });
      const [errors, setErrors] = useState({});
    
      useEffect(() => {
        if (editingJob) setFormData(editingJob);
      }, [editingJob]);
    
      const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });
    
      const validate = () => {
        let newErrors = {};
        if (!formData.title) newErrors.title = "Title required";
        if (!formData.company) newErrors.company = "Company required";
        if (!formData.location) newErrors.location = "Location required";
        return newErrors;
      };
    
      const handleSubmit = (e) => {
        e.preventDefault();
        const v = validate();
        if (Object.keys(v).length > 0) {
          setErrors(v);
          return;
        }
        onSubmit(formData);
        setFormData({ title: "", company: "", location: "", job_type: "", tags: "" });
        setEditingJob(null);
        setErrors({});
        onClose();
      };
    return (
        <form className="job-form" onSubmit={handleSubmit}>
          <h3>{editingJob ? "Edit Job" : "Add Job"}</h3>
          <input name="title" placeholder="Title" value={formData.title} onChange={handleChange} />
          {errors.title && <span className="error">{errors.title}</span>}
    
          <input name="company" placeholder="Company" value={formData.company} onChange={handleChange} />
          {errors.company && <span className="error">{errors.company}</span>}
    
          <input name="location" placeholder="Location" value={formData.location} onChange={handleChange} />
          {errors.location && <span className="error">{errors.location}</span>}
    
          <select name="job_type" value={formData.job_type} onChange={handleChange}>
            <option value="">Select Type</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
          </select>
    
          <input name="tags" placeholder="Tags (comma separated)" value={formData.tags} onChange={handleChange} />
    
          <button  type="submit">{editingJob ? "Update" : "Add"}</button>
        </form>
      );
}

export default JobForm