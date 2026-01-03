import React, { useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const AddCourse = () => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        price: '',
        category: '',
        image_url: ''
    });
    const { user } = useAuth();
    const token = user?.token || localStorage.getItem('token');
    const navigate = useNavigate();

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://localhost:5000/api/teacher/courses', formData, {
                headers: { Authorization: `Bearer ${token}` }
            });
            Swal.fire('Success', 'Course created successfully', 'success');
            navigate('/teacher');
        } catch (err) {
            Swal.fire('Error', err.response?.data?.message || 'Failed to create course', 'error');
        }
    };

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Create New Course</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label className="block text-gray-700 font-bold mb-2">Course Title</label>
                    <input type="text" name="title" value={formData.title} onChange={handleChange} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500" required />
                </div>

                <div>
                    <label className="block text-gray-700 font-bold mb-2">Description</label>
                    <textarea name="description" value={formData.description} onChange={handleChange} rows="4" className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500" required></textarea>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Price ($)</label>
                        <input type="number" name="price" value={formData.price} onChange={handleChange} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500" required />
                    </div>
                    <div>
                        <label className="block text-gray-700 font-bold mb-2">Category</label>
                        <select name="category" value={formData.category} onChange={handleChange} className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500">
                            <option value="">Select Category</option>
                            <option value="Programming">Programming</option>
                            <option value="Design">Design</option>
                            <option value="Business">Business</option>
                            <option value="Marketing">Marketing</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-gray-700 font-bold mb-2">Image URL</label>
                    <input type="text" name="image_url" value={formData.image_url} onChange={handleChange} placeholder="https://..." className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500" />
                </div>

                <div className="flex justify-end gap-4">
                    <button type="button" onClick={() => navigate('/teacher')} className="px-6 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300">Cancel</button>
                    <button type="submit" className="px-6 py-2 text-white bg-amber-600 rounded-lg hover:bg-amber-700">Create Course</button>
                </div>
            </form>
        </div>
    );
};

export default AddCourse;
