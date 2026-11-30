import axiosClient from "./axiosClient";


export const getMyNotifications = () => axiosClient.get("/notifications/me");