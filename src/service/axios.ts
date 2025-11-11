// src/lib/axiosInstance.ts
import axios from "axios";
import { message } from "antd";

// === CẤU HÌNH CHUNG ===
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";

const axiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// === INTERCEPTOR: THÊM TOKEN VÀO HEADER ===
axiosInstance.interceptors.request.use(
  (config) => {
    // LẤY TOKEN TỪ COOKIE (hoặc localStorage)
    // const token = getCookie("admin_token") || getCookie("access_token");
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }

    return config;
  },
  (error) => Promise.reject(error)
);

// === INTERCEPTOR: XỬ LÝ LỖI + REFRESH TOKEN ===
// axiosInstance.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const originalRequest = error.config;

//     // 401 → Token hết hạn → thử refresh
//     if (error.response?.status === 401 && !originalRequest._retry) {
//       originalRequest._retry = true;

//       try {
//         const refreshToken = getCookie("refresh_token");
//         if (!refreshToken) throw new Error("No refresh token");

//         const res = await axios.post(`${API_URL}/auth/refresh`, { refreshToken });
//         const { access_token } = res.data;

//         setCookie("access_token", access_token, 1); // 1 ngày

//         // Gọi lại request cũ
//         return axiosInstance(originalRequest);
//       } catch (refreshError) {
//         // Refresh thất bại → logout
//         deleteCookie("access_token");
//         deleteCookie("refresh_token");
//         deleteCookie("admin_token");
//         message.error("Phiên đăng nhập hết hạn. Vui lòng đăng nhập lại.");
//         window.location.href = "/admin/login";
//       }
//     }

//     // XỬ LÝ LỖI KHÁC
//     const msg = error.response?.data?.message || error.message || "Lỗi không xác định";
//     message.error(msg);

//     return Promise.reject(error);
//   }
// );

export default axiosInstance;
