import axios from "axios";

const API = axios.create({
  baseURL: "https://branch-backend-5pw5.onrender.com/api"
});

export const fetchMessages = () => API.get("/messages");
export const fetchUrgent = () => API.get("/messages/urgent");
export const searchMessages = (q) => API.get(`/messages/search?q=${q}`);
export const createMessage = (data) => API.post("/messages", data);
export const assignMessage = (id, agentName) =>
  API.patch(`/messages/${id}/assign`, { agentName });
export const resolveMessage = (id) =>
  API.patch(`/messages/${id}/resolve`);
