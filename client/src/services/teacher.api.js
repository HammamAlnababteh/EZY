import axios from "axios";
const API = "/api/teacher";

export const getStudents = () => axios.get(`${API}/students`);
export const getCourses = () => axios.get(`${API}/courses`);
export const addCourse = (data) => axios.post(`${API}/courses`, data);
export const deleteCourse = (id) => axios.delete(`${API}/courses/${id}`);
