import axios from "axios";

const API_DOMAIN = "http://localhost:3000/";

const apiClient = axios.create({
  baseURL: API_DOMAIN,
  headers: {
    Accept: "application/json",
  },
});

export const get = async (path, options = {}) => {
  try {
    const token = localStorage.getItem("tokenUser");

    if (token) {
      options.headers = {
        ...options.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    const response = await apiClient.get(path, options);
    return response.data;
  } catch (error) {
    console.log("Lấy dữ liệu thất bại");
    throw error;
  }
};

export const post = async (path, data = {}, options = {}) => {
  try {
    const token = localStorage.getItem("tokenUser");

    if (token) {
      options.headers = {
        ...options.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    const response = await apiClient.post(path, data, options);
    return response.data;
  } catch (error) {
    console.error("Gửi thất bại");
    throw error;
  }
};

export const patch = async (path, data = {}, options = {}) => {
  try {
    const token = localStorage.getItem("tokenUser");

    if (token) {
      options.headers = {
        ...options.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    const response = await apiClient.patch(path, data, options);
    return response.data;
  } catch (error) {
    console.error("Cập nhật thất bại");
    throw error;
  }
};

export const remove = async (path, options = {}) => {
  try {
    const token = localStorage.getItem("tokenUser");

    if (token) {
      options.headers = {
        ...options.headers,
        Authorization: `Bearer ${token}`,
      };
    }

    const response = await apiClient.delete(path, options);
    return response.data;
  } catch (error) {
    console.error("Xoá thất bại");
    throw error;
  }
};
