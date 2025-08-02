"use client";
import React, { useState, useEffect } from "react";
import { Dialog } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/solid";

const EditProfileModal = ({ isOpen, onClose, userData, onSave }) => {
    const [formData, setFormData] = useState(userData || {});

    useEffect(() => {
        setFormData(userData || {});
    }, [userData]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        if (name.includes("recentEducation.")) {
            const key = name.split(".")[1];
            setFormData((prev) => ({
                ...prev,
                recentEducation: {
                    ...prev.recentEducation,
                    [key]: value,
                },
            }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const handleSubmit = () => {
        onSave(formData);
        onClose();
    };

    return (
        <Dialog open={isOpen} onClose={onClose} className="relative z-50">
            {/* Overlay */}
            <div className="fixed inset-0 bg-black/50 transition-opacity" aria-hidden="true" />

            {/* Modal content */}
            <div className="fixed inset-0 flex items-center justify-center px-4 py-8 sm:px-6">
                <Dialog.Panel className="w-full max-w-2xl transform overflow-hidden rounded-2xl bg-white p-6 shadow-xl transition-all">
                    <div className="flex items-center justify-between mb-4">
                        <Dialog.Title className="text-2xl font-semibold text-gray-900">Edit Profile</Dialog.Title>
                        <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
                            <XMarkIcon className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-1">
                        {/* Basic Info */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                            <input name="name" value={formData.name || ""} onChange={handleChange} placeholder="Full Name" className="input" />
                            <input name="bio" value={formData.bio || ""} onChange={handleChange} placeholder="Bio" className="input" />
                            <input name="phone" value={formData.phone || ""} onChange={handleChange} placeholder="Phone" className="input" />
                            <input name="address" value={formData.address || ""} onChange={handleChange} placeholder="Address" className="input" />
                            <input name="country" value={formData.country || ""} onChange={handleChange} placeholder="Country" className="input" />
                            <input name="postalCode" value={formData.postalCode || ""} onChange={handleChange} placeholder="Postal Code" className="input" />
                            <input type="date" name="dateOfBirth" value={formData.dateOfBirth?.slice(0, 10) || ""} onChange={handleChange} className="input" />
                            <select name="gender" value={formData.gender || ""} onChange={handleChange} className="input">
                                <option value="">Select Gender</option>
                                <option value="male">Male</option>
                                <option value="female">Female</option>
                                <option value="other">Other</option>
                                <option value="prefer_not_to_say">Prefer not to say</option>
                            </select>
                        </div>

                        <hr className="my-4 border-gray-200" />

                        {/* Education */}
                        <div>
                            <h3 className="text-lg font-medium text-gray-800 mb-2">Recent Education</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <input name="recentEducation.institution" value={formData.recentEducation?.institution || ""} onChange={handleChange} placeholder="Institution" className="input" />
                                <input name="recentEducation.degree" value={formData.recentEducation?.degree || ""} onChange={handleChange} placeholder="Degree" className="input" />
                                <input name="recentEducation.fieldOfStudy" value={formData.recentEducation?.fieldOfStudy || ""} onChange={handleChange} placeholder="Field of Study" className="input" />
                                <input name="recentEducation.graduationYear" value={formData.recentEducation?.graduationYear || ""} onChange={handleChange} placeholder="Graduation Year" className="input" />
                            </div>
                        </div>
                    </div>

                    <div className="mt-6 flex justify-end space-x-2">
                        <button onClick={onClose} className="px-4 py-2 rounded-md bg-gray-200 hover:bg-gray-300 text-gray-700">
                            Cancel
                        </button>
                        <button onClick={handleSubmit} className="px-4 py-2 rounded-md bg-blue-600 hover:bg-blue-700 text-white font-medium">
                            Save
                        </button>
                    </div>
                </Dialog.Panel>
            </div>
        </Dialog>
    );
};

export default EditProfileModal;
