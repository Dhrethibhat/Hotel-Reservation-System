import axios from "axios";

// Base URL of backend
const API = axios.create({
  baseURL: "http://localhost:5000",
});

export default API;