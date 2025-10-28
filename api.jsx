import axios from 'axios';


const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';


export const getTasks = (params) => axios.get(`${API_BASE}/tasks`, { params }).then(res => res.data);
export const createTask = (payload) => axios.post(`${API_BASE}/tasks`, payload).then(res => res.data);
export const updateTask = (id, payload) => axios.put(`${API_BASE}/tasks/${id}`, payload).then(res => res.data);
export const deleteTask = (id) => axios.delete(`${API_BASE}/tasks/${id}`).then(res => res.data);