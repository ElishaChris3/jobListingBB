import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:5000", // Flask backend
});

// CRUD
export const getJobs = (filters = {}) => API.get("/jobs", { params: filters });
export const addJob = (job) => API.post("/jobs", job);
export const updateJob = (id, job) => API.put(`/jobs/${id}`, job);
export const deleteJob = (id) => API.delete(`/jobs/${id}`);
