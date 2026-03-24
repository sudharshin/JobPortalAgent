import axios from "axios";

const API = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

// ✅ All APIs use same instance
export const studyAPI = (query) => API.post("/study", { query });

export const doubtAPI = (query) => API.post("/doubt", { query });

export const mockTestAPI = (query) => API.post("/mock-test", { query });

export const plannerAPI = (goal) => API.post("/planner", { goal });