import axios from "axios";

const API_URL = "http://localhost:5000/api/users"; // adjust if backend port/path differs

// Create user
export const createUserAPI = (userData) => {
  return axios.post(API_URL, userData);
};

// Get all users
export const getUsersAPI = () => {
  return axios.get(API_URL);
};
