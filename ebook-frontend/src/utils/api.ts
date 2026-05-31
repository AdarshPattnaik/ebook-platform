import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5513";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

// Add token to headers if it exists
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth APIs
export const authAPI = {
  register: (data: { name: string; email: string; password: string }) =>
    apiClient.post("/api/users/register", data),
  login: (data: { email: string; password: string }) =>
    apiClient.post("/api/users/login", data),
};

// Book APIs
export const bookAPI = {
  getBooks: () => apiClient.get("/api/books"),
  getBook: (id: string) => apiClient.get(`/api/books/${id}`),
  createBook: (data: FormData) =>
    apiClient.post("/api/books", data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  updateBook: (id: string, data: FormData) =>
    apiClient.patch(`/api/books/${id}`, data, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  deleteBook: (id: string) => apiClient.delete(`/api/books/${id}`),
};

export default apiClient;
