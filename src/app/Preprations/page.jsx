"use client"
import React, { useState, useEffect } from 'react';
import Select from 'react-select';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Preprations = () => {
    useEffect(() => {
        AOS.init({ duration: 1000, once: true });
    }, []);

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        city: [],
        academicScore: "",
        fieldOfStudy: "",
        totalMarks: "",
        obtainedMarks: "",
        previousField: "",
        budget: "",
        duration: "",
        rankingRange: [1, 5],
        errors: {}
    });

    const cityOptions = [
        { value: "All Pakistan", label: "All Pakistan" },
        { value: "Lahore", label: "Lahore" },
        { value: "Karachi", label: "Karachi" },
        { value: "Islamabad", label: "Islamabad" },
        { value: "Faisalabad", label: "Faisalabad" },
        { value: "Rawalpindi", label: "Rawalpindi" },
        { value: "Multan", label: "Multan" },
        { value: "Peshawar", label: "Peshawar" },
        { value: "Quetta", label: "Quetta" },
        { value: "Sialkot", label: "Sialkot" }
    ];

    const fieldsOfStudy = ["Computer Science", "Engineering", "Medicine", "Business", "Arts", "Law", "Social Sciences", "Education"];
    const previousFields = ["Science", "Arts", "ICS", "Engineering"];

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleCityChange = (selectedOptions) => {
        setFormData({ ...formData, city: selectedOptions });
    };

    const validateForm = () => {
        const errors = {};
        if (!formData.name) errors.name = "Name is required";
        if (!formData.email) errors.email = "Email is required";
        if (!formData.city.length) errors.city = "Please select at least one city";
        if (!formData.totalMarks) errors.totalMarks = "Total marks are required";
        if (!formData.obtainedMarks) errors.obtainedMarks = "Obtained marks are required";
        if (!formData.previousField) errors.previousField = "Please select the field you studied in 12th class";
        if (!formData.fieldOfStudy) errors.fieldOfStudy = "Please select your desired field of study";
        if (!formData.budget) errors.budget = "Budget is required";
        if (!formData.duration) errors.duration = "Program duration is required";
        setFormData({ ...formData, errors });
        return Object.keys(errors).length === 0;
    };

    const handleFormSubmit = (e) => {
        e.preventDefault();
        if (validateForm()) {
            alert('Form submitted successfully!');
        } else {
            alert('Please correct the errors in the form.');
        }
    };

    return (
        <div className="flex flex-col items-center p-8 bg-gradient-to-br from-blue-100 via-gray-100 to-gray-200 min-h-screen">
            <h1 className="text-4xl font-bold mb-6 text-gray-800" data-aos="zoom-in">Students Data Form</h1>
            <form className="w-full max-w-lg bg-white p-6 rounded-lg shadow-lg mb-8" onSubmit={handleFormSubmit} data-aos="fade-up">
                <div className="mb-4" data-aos="fade-up">
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input type="text" name="name" value={formData.name} onChange={handleInputChange} className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" required />
                    {formData.errors.name && <p className="text-red-500 text-sm mt-1">{formData.errors.name}</p>}
                </div>
                <div className="mb-4" data-aos="fade-up">
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" required />
                    {formData.errors.email && <p className="text-red-500 text-sm mt-1">{formData.errors.email}</p>}
                </div>
                <div className="mb-4" data-aos="fade-up">
                    <label className="block text-sm font-medium mb-2">City (Multi-Select)</label>
                    <Select
                        isMulti
                        name="city"
                        options={cityOptions}
                        value={formData.city}
                        onChange={handleCityChange}
                        className="basic-multi-select"
                        classNamePrefix="select"
                    />
                    {formData.errors.city && <p className="text-red-500 text-sm mt-1">{formData.errors.city}</p>}
                </div>
                <div className="mb-4" data-aos="fade-up">
                    <label className="block text-sm font-medium mb-2">Total Marks (12th Class)</label>
                    <input type="number" name="totalMarks" value={formData.totalMarks} onChange={handleInputChange} className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" required />
                    {formData.errors.totalMarks && <p className="text-red-500 text-sm mt-1">{formData.errors.totalMarks}</p>}
                </div>
                <div className="mb-4" data-aos="fade-up">
                    <label className="block text-sm font-medium mb-2">Obtained Marks (12th Class)</label>
                    <input type="number" name="obtainedMarks" value={formData.obtainedMarks} onChange={handleInputChange} className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" required />
                    {formData.errors.obtainedMarks && <p className="text-red-500 text-sm mt-1">{formData.errors.obtainedMarks}</p>}
                </div>
                <div className="mb-4" data-aos="fade-up">
                    <label className="block text-sm font-medium mb-2">Field Studied in 12th Class</label>
                    <select name="previousField" value={formData.previousField} onChange={handleInputChange} className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" required>
                        <option value="">Select Field</option>
                        {previousFields.map((field, index) => (
                            <option key={index} value={field}>{field}</option>
                        ))}
                    </select>
                    {formData.errors.previousField && <p className="text-red-500 text-sm mt-1">{formData.errors.previousField}</p>}
                </div>
                <div className="mb-4" data-aos="fade-up">
                    <label className="block text-sm font-medium mb-2">Field of Study</label>
                    <select name="fieldOfStudy" value={formData.fieldOfStudy} onChange={handleInputChange} className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" required>
                        <option value="">Select Field</option>
                        {fieldsOfStudy.map((field, index) => (
                            <option key={index} value={field}>{field}</option>
                        ))}
                    </select>
                    {formData.errors.fieldOfStudy && <p className="text-red-500 text-sm mt-1">{formData.errors.fieldOfStudy}</p>}
                </div>
                <div className="mb-4" data-aos="fade-up">
                    <label className="block text-sm font-medium mb-2">Budget (PKR)</label>
                    <input type="number" name="budget" value={formData.budget} onChange={handleInputChange} className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" required />
                    {formData.errors.budget && <p className="text-red-500 text-sm mt-1">{formData.errors.budget}</p>}
                </div>
                <div className="mb-4" data-aos="fade-up">
                    <label className="block text-sm font-medium mb-2">Program Duration (Years)</label>
                    <input type="number" name="duration" value={formData.duration} onChange={handleInputChange} className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400" required />
                    {formData.errors.duration && <p className="text-red-500 text-sm mt-1">{formData.errors.duration}</p>}
                </div>
                <button type="submit" className="w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors" data-aos="zoom-in-up">
                    Submit Preferences
                </button>
            </form>
        </div>
    );
};

export default Preprations;
