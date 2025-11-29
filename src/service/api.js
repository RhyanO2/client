import axios from "axios";
export const production = "http://localhost:3000";

const api = axios.create({
  baseURL: production,
  headers: {
    "Content-Type": "application/json",
  },
});

export default api;
