import axios from "axios";

const api = axios.create({
  // baseURL: "http://localhost:5000/api", 
  // baseURL: "https://fleetlink-backend-phsx.onrender.com/api",
   baseURL: `${import.meta.env.VITE_API_URL}/api`,
});

export default api;
