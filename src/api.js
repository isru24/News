import axios from "axios";

const BASE_URL = "http://localhost/news/wp-json"; 
const TOKEN = localStorage.getItem("token"); 

const axiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: {
    Authorization: TOKEN ? `Bearer ${TOKEN}` : "",
    "Content-Type": "application/json",
  },
  withCredentials: true, 
});

export const loginUser = (username, password) =>
  axios.post(`${BASE_URL}/jwt-auth/v1/token`, { username, password });

export const fetchPosts = () =>
  axiosInstance.get("/wp/v2/posts?status=draft,submitted,rejected,publish");

export const submitPost = (postId, notes) =>
  axiosInstance.post(`/news-workflow/v1/submit/${postId}`, { notes });

export const reviewPost = (postId, action, notes) =>
  axiosInstance.post(`/news-workflow/v1/review/${postId}`, { action, notes });
