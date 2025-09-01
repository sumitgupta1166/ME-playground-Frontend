 import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: false, // set true if backend uses cookies
});

// Example endpoints (centralized for reuse)
export const endpoints = {
  health: "/health",
  profile: "/profile",
  profileList: "/profile/list",
  search: "/search",
  projects: "/projects",
  skillsTop: "/skills/top",
};

export default api;
