import axiosClient from './axiosClient';

const taskApi = {
    getAll() {
        return axiosClient.get('/task/list');
    },
    create(data) {
        return axiosClient.post('/task/create', data);
    },
    update(id, data) {
        return axiosClient.put(`/task/update/${id}`, data);
    },
    delete(id) {
        return axiosClient.delete(`/task/delete/${id}`);
    }
};

export default taskApi;