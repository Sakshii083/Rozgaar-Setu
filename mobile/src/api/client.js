import axios from "axios";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

// Default API URL (Android Emulator uses 10.0.2.2, physical devices can override)
const DEFAULT_URL = Platform.OS === "android" ? "http://10.0.2.2:5000/api" : "http://localhost:5000/api";

export let BASE_API_URL = DEFAULT_URL;
const unauthorizedHandlers = new Set();

export const addUnauthorizedHandler = (handler) => {
  unauthorizedHandlers.add(handler);
  return () => unauthorizedHandlers.delete(handler);
};

const notifyUnauthorized = () => {
  unauthorizedHandlers.forEach((handler) => handler());
};

const apiClient = axios.create({
  baseURL: DEFAULT_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Configure or override custom backend URL (for physical device testing over Wi-Fi)
export const setCustomApiUrl = async (customUrl) => {
  if (customUrl && customUrl.trim()) {
    BASE_API_URL = customUrl.trim();
    apiClient.defaults.baseURL = BASE_API_URL;
    await AsyncStorage.setItem("custom_api_url", BASE_API_URL);
  }
};

// Initialize stored backend URL on app boot
export const initApiUrl = async () => {
  try {
    const savedUrl = await AsyncStorage.getItem("custom_api_url");
    if (savedUrl) {
      BASE_API_URL = savedUrl;
      apiClient.defaults.baseURL = savedUrl;
    }
  } catch (err) {
    console.warn("Failed to load saved API URL", err);
  }
};

// Request interceptor to attach JWT token
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await AsyncStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (err) {
      console.warn("Error reading auth token from storage", err);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for graceful error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // If network error (offline or server down), pass descriptive message
    if (!error.response) {
      return Promise.reject({
        message: "Unable to connect to Rozgaar Setu server. Please check your internet connection or use offline assistance.",
        isNetworkError: true,
      });
    }
    const isAuthFailure =
      error.response?.status === 401 &&
      ["TOKEN_EXPIRED", "TOKEN_INVALID"].includes(error.response?.data?.code);

    if (isAuthFailure) {
      AsyncStorage.removeItem("token");
      AsyncStorage.removeItem("user");
      notifyUnauthorized();
    }
    return Promise.reject(error);
  }
);

export default apiClient;
