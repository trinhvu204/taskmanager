import axiosClient from "./axiosClient";


export const getMyGroups = () => axiosClient.get("/groups/my");
export const createGroup = data => axiosClient.post("/groups", data);
export const getGroupById = id => axiosClient.get(`/groups/${id}`);
export const deleteGroup = id => axiosClient.delete(`/groups/${id}`);
export const addUserToGroup = (groupId, userId) => axiosClient.post(`/groups/${groupId}/users`, { userId });
export const removeUserFromGroup = (groupId, userId) => axiosClient.delete(`/groups/${groupId}/users/${userId}`);
