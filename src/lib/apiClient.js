import axios from "axios"

const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
})

api.interceptors.request.use((config) => {

  if (typeof window !== "undefined") {
    const token = localStorage.getItem("token")

    if (token && !config.url.includes("/auth/login")) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }

  return config
})

export async function apiRequest(endpoint, options = {}) {
  const response = await api({
    url: endpoint,
    method: options.method || "GET",
    data: options.body ? JSON.parse(options.body) : undefined,
    headers: options.headers || {},
  })

  return response.data
}