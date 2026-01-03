import axios from "axios";
const API = "/api/admin";

export const getTeachers = () => axios.get(`${API}/teachers`);
export const addTeacher = (data) => axios.post(`${API}/teachers`, data);
export const deleteTeacher = (id) => axios.delete(`${API}/teachers/${id}`);
export const getPlans = () => axios.get(`${API}/plans`);
export const updatePlan = (id, data) => axios.put(`${API}/plans/${id}`, data);
export const getCourses = () => axios.get(`${API}/courses`);
export const updateCourse = (id, data) => axios.put(`${API}/courses/${id}`, data);
export const deleteCourse = (id) => axios.delete(`${API}/courses/${id}`);
