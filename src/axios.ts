import axios from "axios";

const axiosInstace = axios.create({
    baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
});

// Add interceptors (optional)
axiosInstace.interceptors.request.use(
    (config) => {
        const user = sessionStorage.getItem('user');
        const token = user
            ? JSON.parse(user)?.token
            : null;

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

axiosInstace.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            sessionStorage.removeItem("user");
            
            // Dispatch a global auth event
            window.dispatchEvent(new Event("auth:logout"));
        }
        return Promise.reject(error);
    }
);

export default axiosInstace;
