import axios from "axios";
import { getUserInfoKey } from "shared/util/localstorageUtil";

const axiosBaseInstance = axios.create({
    baseURL: import.meta.env.VITE_BASE_URL,
    headers: {
        "Content-Type": "application/json"
    }
});

axiosBaseInstance.interceptors.request.use(
    (config) => {
        if (config.url) {
            config.url = config.url.replace(/\s+/g, '');
        }      
        const token = getUserInfoKey("token");
        if (token) {
            config.headers["Authorization"] = `Bearer ${localStorage.userInfo}`;
            config.headers["Authorization2"] = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor to handle 401 unauthorized errors
axiosBaseInstance.interceptors.response.use(
    (response) => response,
    (error) => {
        console.log("helo", error);
        if (error.response && error.response.status === 401) {
            localStorage.removeItem("token");
            localStorage.removeItem("userInfo");
            window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

export { axiosBaseInstance };
