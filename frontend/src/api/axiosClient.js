import axios from 'axios';

// ─── Tạo Axios instance với cấu hình chung ────────────────────────────────────
const axiosClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 giây
});

// ─── Request Interceptor ──────────────────────────────────────────────────────
// Tự động đính kèm JWT token vào mỗi request
axiosClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ─── Response Interceptor ─────────────────────────────────────────────────────
// Xử lý lỗi tập trung: trả về data trực tiếp, bắt lỗi 401/403
axiosClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      // Token hết hạn → redirect về login
      localStorage.removeItem('token');
      window.location.href = '/login';
    }

    if (status === 403) {
      console.error('Không có quyền truy cập.');
    }

    const message =
      error.response?.data?.message || error.message || 'Lỗi không xác định';
    console.error(`[API Error ${status}]:`, message);

    return Promise.reject(error);
  }
);

export default axiosClient;
