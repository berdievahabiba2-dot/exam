
import axios, { type InternalAxiosRequestConfig } from "axios";
import { useAuth } from "@/store/auth";
const baseURL = process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:3000/api/v1";
export const api = axios.create({ baseURL, withCredentials: true });
api.interceptors.request.use((config) => {
  const token = useAuth.getState().accessToken;
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };
let refreshing: Promise<string> | null = null;
api.interceptors.response.use(
  (res) => res,
  async (error) => {
    const original = error.config as RetryConfig | undefined;
    if (!original) return Promise.reject(error);
    const { refreshToken, setAuth, logout } = useAuth.getState();
    if (error.response?.status !== 401 || original._retry || !refreshToken) {
      return Promise.reject(error);
    }
    original._retry = true;
    try {
      if (!refreshing) {
        refreshing = axios
          .post(`${baseURL}/auth/refresh`, { refresh_token: refreshToken })
          .then((r) => {
            setAuth(r.data);
            return r.data.access_token as string;
          })
          .finally(() => {
            refreshing = null;
          });
      }
      const token = await refreshing;
      original.headers.Authorization = `Bearer ${token}`;
      return api(original);
    } catch {
      logout();
      if (typeof window !== "undefined") {
        window.location.href = "/login";
      }
      return Promise.reject(error);
    }
  }
);
