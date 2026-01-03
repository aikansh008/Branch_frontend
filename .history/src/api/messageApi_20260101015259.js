import axios from "axios";

const API = axios.create({
  baseURL: "https://branch-backend-5pw5.onrender.com/api"
});

export const fetchMessages = () => API.get("/messages");
export const fetchUrgentMessages = () => API.get("/messages/urgent");
export const searchMessages = (q) => API.get(`/messages/search?q=${q}`);
export const assignMessage = (id, agentName) =>
  API.patch(`/messages/${id}/assign`, { agentName });
export const resolveMessage = (id) =>
  API.patch(`/messages/${id}/resolve`);
