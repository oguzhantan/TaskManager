import axios from "axios";

// Use Vite env var `VITE_API_BASE` when available, otherwise fall back to the
// previously used backend address which many dev setups used.
const baseURL = import.meta.env.VITE_API_BASE ?? "https://localhost:7048/api";

const axiosClient = axios.create({
    baseURL,
    headers: {
        "Content-Type": "application/json",
    },
});

export default axiosClient;