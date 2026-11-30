import axiosClient from "./axiosClient";

export const taskApi = {
    getAll: () => axiosClient.get("/tasks"),
    create: (data) => axiosClient.post("/tasks", data),
    update: (id, data) => axiosClient.put(`/tasks/${id}`, data),
    updateStatus: (id, status) => axiosClient.patch(`/tasks/${id}/status`, { status }),
    delete: (id) => axiosClient.delete(`/tasks/${id}`)
};

export const groupApi = {
    getMyGroups: () => axiosClient.get("/groups/my"),
    create: (data) => axiosClient.post("/groups", data),
    getDetail: (groupId) => axiosClient.get(`/groups/${groupId}`),
    addMember: (groupId, userId) => axiosClient.post(`/groups/${groupId}/users`, { userId }),
    removeMember: (groupId, userId) => axiosClient.delete(`/groups/${groupId}/users`, { data: { userId } }),
    delete: (groupId) => axiosClient.delete(`/groups/${groupId}`)
};

export const userApi = {
    getAll: () => axiosClient.get("/users")
};