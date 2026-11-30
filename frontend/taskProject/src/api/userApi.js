import axiosClient from "./axiosClient";

export const userApi = {
  getAll: () => axiosClient.get("/users"),
  create: (data) => axiosClient.post("/users", data),
  getById: (id) => axiosClient.get(`/users/${id}`),
  update: (id, data) => axiosClient.put(`/users/${id}`, data),
  delete: (id) => axiosClient.delete(`/users/${id}`)
};
