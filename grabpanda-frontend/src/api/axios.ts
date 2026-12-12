// src/api/axios.ts
import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080/api", // adjust your port/baseURL if needed
});

api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token"); // or "jwtToken" / whatever key you store it under
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export default api;