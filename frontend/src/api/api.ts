import axios from "axios";
import { API_BASE_URL } from "../utils/constnt";

const api = axios.create({
    baseURL: API_BASE_URL,
    withCredentials: true, 
});

// Request Interceptor → attach token
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers = config.headers || {};
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

// Response Interceptor → handle 401
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            localStorage.removeItem("token");
            window.location.href = "/login"; 
        }
        return Promise.reject(error);
    }
);

export default api;
