import axios from "axios";
import authService from "./services/auth_service";

const axiosInstace = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials: true,
    timeout: 10000,
});

axiosInstace.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;

        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;

            try {
                await authService.refreshToken();
                return axiosInstace(originalRequest);
            } catch {
                window.location.href = "/";
                return Promise.reject(error);
            }
        }

        return Promise.reject(error);
    }
);


export default axiosInstace;
