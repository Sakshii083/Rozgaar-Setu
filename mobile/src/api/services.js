import apiClient from "./client";

// ========================
// AUTHENTICATION APIs
// ========================
export const loginUser = (email, password) => {
  return apiClient.post("/auth/login", { email, password });
};

export const registerUser = (userData) => {
  return apiClient.post("/auth/register", userData);
};

// ========================
// JOB APIs
// ========================
export const fetchJobs = (params = {}) => {
  return apiClient.get("/jobs", { params });
};

export const fetchJobById = (jobId) => {
  return apiClient.get(`/jobs/${jobId}`);
};

export const postNewJob = (jobData) => {
  return apiClient.post("/jobs", jobData);
};

export const fetchMyJobs = () => {
  return apiClient.get("/jobs/my");
};

export const deleteJob = (jobId) => {
  return apiClient.delete(`/jobs/${jobId}`);
};

// ========================
// WORKER APIs
// ========================
export const searchWorkers = (skill, city) => {
  const params = {};
  if (skill) params.skill = skill;
  if (city) params.city = city;
  return apiClient.get("/workers/search", { params });
};

export const registerWorkerDirectory = (workerData) => {
  return apiClient.post("/workers/register", workerData);
};

// ========================
// APPLICATION APIs
// ========================
export const applyForJob = (jobId) => {
  return apiClient.post("/applications/apply", { jobId });
};

export const fetchWorkerApplications = () => {
  return apiClient.get("/applications/worker");
};

export const fetchEmployerApplications = () => {
  return apiClient.get("/applications/employer");
};

export const updateApplicationStatus = (applicationId, status) => {
  return apiClient.put(`/applications/status/${applicationId}`, { status });
};

// ========================
// USER & PROFILE APIs
// ========================
export const fetchUserProfile = () => {
  return apiClient.get("/users/profile");
};

export const updateUserProfile = (profileData) => {
  return apiClient.put("/users/profile", profileData);
};

// ========================
// STATS API
// ========================
export const fetchPlatformStats = () => {
  return apiClient.get("/stats");
};
