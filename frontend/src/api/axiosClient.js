import axios from "axios";
import { toast } from "react-toastify";

let activeRequests = 0;
let setGlobalLoading;

export function registerLoadingSetter(fn) {
  setGlobalLoading = fn;
}

const client = axios.create({
  baseURL: "http://localhost:5000",
});

client.interceptors.request.use((config) => {
  activeRequests++;
  if (setGlobalLoading) setGlobalLoading(true);
  return config;
});

client.interceptors.response.use(
  (res) => {
    activeRequests--;
    if (activeRequests === 0 && setGlobalLoading) setGlobalLoading(false);
    return res;
  },
  (err) => {
    activeRequests--;
    if (activeRequests === 0 && setGlobalLoading) setGlobalLoading(false);
    toast.error(err.response?.data?.message || "Something went wrong!");
    return Promise.reject(err);
  }
);

export default client;
