
import axios, {
    AxiosError,
    type AxiosRequestConfig,
    type AxiosResponse,
    type InternalAxiosRequestConfig,
} from "axios";
import config from "../config/config";

export const TOKEN_KEY = `${config.APP_NAME}_TOKEN`;

export const api = axios.create({
    baseURL: `${config.ENDPOINT_API}/api`,
    withCredentials: true,
    timeout: 30000,
});

api.interceptors.request.use(
    (config: AxiosRequestConfig) => {
        const token = localStorage.getItem(TOKEN_KEY);
        config.headers = {
            ...config.headers,
        };
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config as
            | InternalAxiosRequestConfig<any>
            | Promise<InternalAxiosRequestConfig<any>>;
    },
    (error) => {
        Promise.reject(error);
    }
);

api.interceptors.response.use(
    (response: AxiosResponse) => {
        // response 200
        if (response.data) {
            return response.data;
        }
        return response;
    },
    (error: AxiosError & string) => {
        // response 400+
        if (/401/.test(error)) {
            localStorage.removeItem(TOKEN_KEY);
            window.location.reload();
        }
        const err = (error.response && error.response.data) || error;

        return Promise.reject(err);
    }
);

