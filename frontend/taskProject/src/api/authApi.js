import axiosClient from './axiosClient';

const authApi = {
    login: (params) => {
        const url = '/auth/login'; // Đường dẫn API Backend
        return axiosClient.post(url, params);
    },
    register(data) {
        return axiosClient.post('/auth/register', data);
    },
    getMe() {
        return axiosClient.get('/auth/me');
    },
    getGroupMembers() { return axiosClient.get('/auth/members'); },
    getAllUsers() {
        return axiosClient.get('/user/list'); 
    }
};

export default authApi;