"use client";

import { useState, useEffect } from "react";
import { Edit, User, X, Camera, Mail, Phone, MapPin, Briefcase, GraduationCap, Globe, Calendar, Heart } from "lucide-react";

const ProfilePage = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [formData, setFormData] = useState({});
    const [saving, setSaving] = useState(false);
    const [imagePreview, setImagePreview] = useState(null);

    // SweetAlert2 functions (since we can't import, we'll use inline script)
    const showSuccessAlert = (title, text) => {
        // In a real app, you would import Swal from 'sweetalert2'
        if (typeof window !== 'undefined' && window.Swal) {
            window.Swal.fire({
                icon: 'success',
                title: title,
                text: text,
                confirmButtonColor: '#2563eb',
                timer: 3000,
                timerProgressBar: true,
                showConfirmButton: false
            });
        } else {
            alert(title + ': ' + text);
        }
    };

    const showErrorAlert = (title, text) => {
        if (typeof window !== 'undefined' && window.Swal) {
            window.Swal.fire({
                icon: 'error',
                title: title,
                text: text,
                confirmButtonColor: '#dc2626'
            });
        } else {
            alert(title + ': ' + text);
        }
    };

    const showConfirmDialog = (title, text, callback) => {
        if (typeof window !== 'undefined' && window.Swal) {
            window.Swal.fire({
                title: title,
                text: text,
                icon: 'question',
                showCancelButton: true,
                confirmButtonColor: '#2563eb',
                cancelButtonColor: '#6b7280',
                confirmButtonText: 'Yes, save changes!',
                cancelButtonText: 'Cancel'
            }).then((result) => {
                if (result.isConfirmed) {
                    callback();
                }
            });
        } else {
            if (confirm(title + '\n' + text)) {
                callback();
            }
        }
    };

    useEffect(() => {
        // Load SweetAlert2 dynamically
        if (typeof window !== 'undefined' && !window.Swal) {
            const script = document.createElement('script');
            script.src = 'https://cdnjs.cloudflare.com/ajax/libs/sweetalert2/11.7.32/sweetalert2.all.min.js';
            document.head.appendChild(script);
        }

        const fetchUser = async () => {
            const userString = localStorage.getItem("user");
            const userObj = userString ? JSON.parse(userString) : null;

            if (!userObj?.id) {
                // Simulate loading for demo
                setTimeout(() => {
                    setLoading(false);
                }, 1000);
                return;
            }

            try {
                const res = await fetch(`/api/user/${userObj.id}`);
                const data = await res.json();

                if (data.success) {
                    setUser(data.user);
                    setFormData(data.user);
                } else {
                    showErrorAlert('Authentication Error', 'Please sign in again.');
                }
            } catch (err) {
                console.error("Error fetching user:", err);
                showErrorAlert('Connection Error', 'Unable to fetch profile data.');
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        if (name.startsWith('socialLinks.')) {
            const socialKey = name.split('.')[1];
            setFormData(prev => ({
                ...prev,
                socialLinks: {
                    ...prev.socialLinks,
                    [socialKey]: value
                }
            }));
        } else {
            setFormData(prev => ({
                ...prev,
                [name]: value,
            }));
        }
    };

    const handleImageUpload = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setImagePreview(e.target.result);
                setFormData(prev => ({
                    ...prev,
                    profileImage: e.target.result
                }));
            };
            reader.readAsDataURL(file);
        }
    };

    const handleUpdate = () => {
        showConfirmDialog(
            'Save Changes?',
            'Are you sure you want to update your profile information?',
            async () => {
                setSaving(true);
                try {
                    const res = await fetch(`/api/updateUser/${user._id}`, {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(formData),
                    });
                    const data = await res.json();

                    if (data.success) {
                        setUser(data.user);
                        setEditModalOpen(false);
                        showSuccessAlert('Success!', 'Your profile has been updated successfully.');
                    } else {
                        showErrorAlert('Update Failed', 'Unable to update your profile. Please try again.');
                    }
                } catch (error) {
                    console.error(error);
                    showErrorAlert('Error', 'Something went wrong while updating your profile.');
                } finally {
                    setSaving(false);
                }
            }
        );
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100">
                <div className="text-center">
                    <div className="relative">
                        <div className="animate-spin rounded-full h-16 w-16 border-4 border-blue-200 border-t-blue-600 mx-auto"></div>
                        <div className="absolute inset-0 rounded-full bg-blue-50 opacity-20 animate-pulse"></div>
                    </div>
                    <p className="mt-6 text-gray-600 font-medium">Loading your profile...</p>
                    <div className="mt-2 flex justify-center space-x-1">
                        <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce"></div>
                        <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="h-2 w-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                </div>
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100">
                <div className="text-center">
                    <div className="bg-white rounded-xl shadow-2xl p-12 max-w-md">
                        <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <User className="w-10 h-10 text-gray-400" />
                        </div>
                        <h2 className="text-2xl font-bold text-gray-900 mb-3">Welcome!</h2>
                        <p className="text-gray-600 mb-8">Create your profile to get started with our amazing features.</p>
                        <button
                            onClick={() => window.location.href = '/Signin'}
                            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white px-8 py-3 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 shadow-lg"
                        >
                            Get Started
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50 py-8">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
               
                <div className="relative bg-yellow-100 rounded-2xl shadow-xl mb-8 overflow-hidden">

                    <div className="absolute inset-0 bg-black opacity-20"></div>
                    <div className="relative p-8">
                        <div className="flex flex-col md:flex-row items-center md:items-end space-y-4 md:space-y-0 md:space-x-6">
                            <div className="relative group">
                                <div className="w-24 h-24 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center border-4 border-white/30">
                                    {user.profileImage ? (
                                        <img src={user.profileImage} alt="Profile" className="w-20 h-20 rounded-full object-cover" />
                                    ) : (
                                        <User className="w-12 h-12 text-white" />
                                    )}
                                </div>
                                <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                                    <Camera className="w-6 h-6 text-white" />
                                </div>
                            </div>
                            <div className="text-center md:text-left flex-1">
                                <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">{user.name}</h1>
                                <p className="text-blue-100 text-lg mb-3">{user.occupation || 'Professional'}</p>
                                <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm text-blue-100">
                                    {user.email && (
                                        <div className="flex items-center space-x-1">
                                            <Mail className="w-4 h-4" />
                                            <span>{user.email}</span>
                                        </div>
                                    )}
                                    {user.country && (
                                        <div className="flex items-center space-x-1">
                                            <MapPin className="w-4 h-4" />
                                            <span>{user.country}</span>
                                        </div>
                                    )}
                                </div>
                            </div>
                            <button
                                onClick={() => setEditModalOpen(true)}
                                className="bg-white/20 backdrop-blur-sm hover:bg-white/30 text-white px-6 py-3 rounded-xl flex items-center space-x-2 transition-all duration-200 border border-white/30 hover:border-white/50 shadow-lg hover:shadow-xl transform hover:scale-105"
                            >
                                <Edit className="w-5 h-5" />
                                <span className="font-medium">Edit Profile</span>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Enhanced Profile Cards */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Personal Information */}
                    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="p-3 bg-blue-100 rounded-lg">
                                <User className="w-6 h-6 text-blue-600" />
                            </div>
                            <h2 className="text-xl font-semibold text-gray-900">Personal Info</h2>
                        </div>
                        <div className="space-y-4">
                            <InfoField icon={<User className="w-4 h-4" />} label="Full Name" value={user.name} />
                            <InfoField icon={<Mail className="w-4 h-4" />} label="Email" value={user.email} />
                            <InfoField icon={<Phone className="w-4 h-4" />} label="Phone" value={user.phone} />
                            <InfoField icon={<Heart className="w-4 h-4" />} label="Gender" value={user.gender} />
                            <InfoField icon={<Calendar className="w-4 h-4" />} label="Date of Birth"
                                value={user.dateOfBirth ? new Date(user.dateOfBirth).toLocaleDateString() : 'Not specified'} />
                        </div>
                    </div>

                    {/* Location & Contact */}
                    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="p-3 bg-green-100 rounded-lg">
                                <MapPin className="w-6 h-6 text-green-600" />
                            </div>
                            <h2 className="text-xl font-semibold text-gray-900">Location</h2>
                        </div>
                        <div className="space-y-4">
                            <InfoField icon={<Globe className="w-4 h-4" />} label="Country" value={user.country} />
                            <InfoField icon={<MapPin className="w-4 h-4" />} label="Address" value={user.address} />
                            <InfoField icon={<MapPin className="w-4 h-4" />} label="Postal Code" value={user.postalCode} />
                            <InfoField icon={<Globe className="w-4 h-4" />} label="Language" value={user.preferredLanguage} />
                        </div>
                    </div>

                    {/* Professional Information */}
                    <div className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100">
                        <div className="flex items-center space-x-3 mb-6">
                            <div className="p-3 bg-purple-100 rounded-lg">
                                <Briefcase className="w-6 h-6 text-purple-600" />
                            </div>
                            <h2 className="text-xl font-semibold text-gray-900">Professional</h2>
                        </div>
                        <div className="space-y-4">
                            <InfoField icon={<Briefcase className="w-4 h-4" />} label="Occupation" value={user.occupation} />
                            <InfoField icon={<GraduationCap className="w-4 h-4" />} label="Education" value={user.recentEducation} />
                            {user.bio && (
                                <div>
                                    <label className="text-sm font-medium text-gray-500 mb-2 block">Bio</label>
                                    <p className="text-gray-900 text-sm leading-relaxed bg-gray-50 p-3 rounded-lg">{user.bio}</p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Social Links - Full Width */}
                    {user.socialLinks && Object.keys(user.socialLinks).length > 0 && (
                        <div className="lg:col-span-3 bg-white rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 p-6 border border-gray-100">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="p-3 bg-indigo-100 rounded-lg">
                                    <Globe className="w-6 h-6 text-indigo-600" />
                                </div>
                                <h2 className="text-xl font-semibold text-gray-900">Social Links</h2>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                                {Object.entries(user.socialLinks || {}).map(([key, value]) =>
                                    value ? (
                                        <div key={key} className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors cursor-pointer">
                                            <label className="text-sm font-medium text-gray-500 capitalize block mb-1">{key}</label>
                                            <p className="text-blue-600 hover:text-blue-800 font-medium text-sm truncate">{value}</p>
                                        </div>
                                    ) : null
                                )}
                            </div>
                        </div>
                    )}
                </div>

                {/* Enhanced Edit Modal */}
                {editModalOpen && (
                    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                        <div className="bg-white rounded-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden shadow-2xl animate-in fade-in duration-300">
                            {/* Modal Header */}
                            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <h2 className="text-2xl font-bold">Edit Profile</h2>
                                        <p className="text-blue-100 mt-1">Update your information</p>
                                    </div>
                                    <button
                                        onClick={() => setEditModalOpen(false)}
                                        className="p-2 hover:bg-white/20 rounded-lg transition-colors"
                                    >
                                        <X className="w-6 h-6" />
                                    </button>
                                </div>
                            </div>

                            {/* Modal Body */}
                            <div className="p-6 overflow-y-auto max-h-[calc(90vh-180px)]">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* Profile Image Upload */}
                                    <div className="md:col-span-2 text-center mb-6">
                                        <div className="relative inline-block">
                                            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4 overflow-hidden">
                                                {imagePreview || user.profileImage ? (
                                                    <img src={imagePreview || user.profileImage} alt="Profile" className="w-full h-full object-cover" />
                                                ) : (
                                                    <User className="w-12 h-12 text-gray-400" />
                                                )}
                                            </div>
                                            <label className="absolute bottom-0 right-0 bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full cursor-pointer shadow-lg">
                                                <Camera className="w-4 h-4" />
                                                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                                            </label>
                                        </div>
                                        <p className="text-sm text-gray-500">Click the camera icon to update your profile photo</p>
                                    </div>

                                    {/* Form Fields with Enhanced Styling */}
                                    <FormSection title="Personal Information" />

                                    <FormField
                                        label="Full Name"
                                        name="name"
                                        value={formData.name || ""}
                                        onChange={handleChange}
                                        placeholder="Enter your full name"
                                        required
                                    />

                                    <FormField
                                        label="Phone Number"
                                        name="phone"
                                        value={formData.phone || ""}
                                        onChange={handleChange}
                                        placeholder="+1-xxx-xxx-xxxx"
                                    />

                                    <FormSelect
                                        label="Gender"
                                        name="gender"
                                        value={formData.gender || ""}
                                        onChange={handleChange}
                                        options={[
                                            { value: "", label: "Select Gender" },
                                            { value: "male", label: "Male" },
                                            { value: "female", label: "Female" },
                                            { value: "other", label: "Other" },
                                            { value: "prefer not to say", label: "Prefer not to say" }
                                        ]}
                                    />

                                    <FormField
                                        label="Date of Birth"
                                        name="dateOfBirth"
                                        type="date"
                                        value={formData.dateOfBirth?.slice(0, 10) || ""}
                                        onChange={handleChange}
                                    />

                                    <FormSection title="Location Information" />

                                    <FormSelect
                                        label="Country"
                                        name="country"
                                        value={formData.country || ""}
                                        onChange={handleChange}
                                        options={[
                                            { value: "", label: "Select Country" },
                                            { value: "United States", label: "United States" },
                                            { value: "Canada", label: "Canada" },
                                            { value: "United Kingdom", label: "United Kingdom" },
                                            { value: "Australia", label: "Australia" },
                                            { value: "Germany", label: "Germany" },
                                            { value: "France", label: "France" },
                                            { value: "Japan", label: "Japan" },
                                            { value: "India", label: "India" },
                                            { value: "Pakistan", label: "Pakistan" },
                                            { value: "Other", label: "Other" }
                                        ]}
                                    />

                                    <FormField
                                        label="Postal Code"
                                        name="postalCode"
                                        value={formData.postalCode || ""}
                                        onChange={handleChange}
                                        placeholder="Enter postal code"
                                    />

                                    <div className="md:col-span-2">
                                        <FormField
                                            label="Address"
                                            name="address"
                                            value={formData.address || ""}
                                            onChange={handleChange}
                                            placeholder="Enter your address"
                                            isTextarea
                                            rows={2}
                                        />
                                    </div>

                                    <FormSection title="Professional Information" />

                                    <FormField
                                        label="Occupation"
                                        name="occupation"
                                        value={formData.occupation || ""}
                                        onChange={handleChange}
                                        placeholder="Enter your occupation"
                                    />

                                    <FormSelect
                                        label="Education Level"
                                        name="recentEducation"
                                        value={formData.recentEducation || ""}
                                        onChange={handleChange}
                                        options={[
                                            { value: "", label: "Select Education Level" },
                                            { value: "High School Diploma", label: "High School Diploma" },
                                            { value: "Associate Degree", label: "Associate Degree" },
                                            { value: "Bachelor's Degree", label: "Bachelor's Degree" },
                                            { value: "Master's Degree", label: "Master's Degree" },
                                            { value: "Doctorate", label: "Doctorate" },
                                            { value: "Professional Certificate", label: "Professional Certificate" },
                                            { value: "Other", label: "Other" }
                                        ]}
                                    />

                                    <FormSelect
                                        label="Preferred Language"
                                        name="preferredLanguage"
                                        value={formData.preferredLanguage || ""}
                                        onChange={handleChange}
                                        options={[
                                            { value: "", label: "Select Language" },
                                            { value: "English", label: "English" },
                                            { value: "Spanish", label: "Spanish" },
                                            { value: "French", label: "French" },
                                            { value: "German", label: "German" },
                                            { value: "Chinese", label: "Chinese" },
                                            { value: "Japanese", label: "Japanese" },
                                            { value: "Arabic", label: "Arabic" },
                                            { value: "Urdu", label: "Urdu" },
                                            { value: "Other", label: "Other" }
                                        ]}
                                    />

                                    <div className="md:col-span-2">
                                        <FormField
                                            label="Bio"
                                            name="bio"
                                            value={formData.bio || ""}
                                            onChange={handleChange}
                                            placeholder="Tell us about yourself..."
                                            isTextarea
                                            rows={3}
                                        />
                                    </div>

                                    <FormSection title="Social Links" />

                                    <FormField
                                        label="LinkedIn"
                                        name="socialLinks.linkedin"
                                        value={formData.socialLinks?.linkedin || ""}
                                        onChange={handleChange}
                                        placeholder="linkedin.com/in/username"
                                    />

                                    <FormField
                                        label="Twitter"
                                        name="socialLinks.twitter"
                                        value={formData.socialLinks?.twitter || ""}
                                        onChange={handleChange}
                                        placeholder="@username"
                                    />

                                    <FormField
                                        label="GitHub"
                                        name="socialLinks.github"
                                        value={formData.socialLinks?.github || ""}
                                        onChange={handleChange}
                                        placeholder="github.com/username"
                                    />

                                    <FormField
                                        label="Website"
                                        name="socialLinks.website"
                                        value={formData.socialLinks?.website || ""}
                                        onChange={handleChange}
                                        placeholder="https://yourwebsite.com"
                                    />
                                </div>
                            </div>

                            {/* Enhanced Modal Footer */}
                            <div className="bg-gray-50 px-6 py-4 border-t flex justify-end space-x-3">
                                <button
                                    onClick={() => setEditModalOpen(false)}
                                    className="px-6 py-2.5 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                                    disabled={saving}
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleUpdate}
                                    disabled={saving}
                                    className="px-8 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 font-medium shadow-lg hover:shadow-xl transform hover:scale-105"
                                >
                                    {saving && (
                                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                                    )}
                                    <span>{saving ? 'Saving Changes...' : 'Save Changes'}</span>
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

// Helper Components
const InfoField = ({ icon, label, value }) => (
    <div className="flex items-start space-x-3">
        <div className="text-gray-400 mt-1">{icon}</div>
        <div className="flex-1">
            <label className="text-sm font-medium text-gray-500 block mb-1">{label}</label>
            <p className="text-gray-900 font-medium">{value || 'Not specified'}</p>
        </div>
    </div>
);

const FormSection = ({ title }) => (
    <div className="md:col-span-2 mt-8 first:mt-0">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 pb-2 border-b border-gray-200">{title}</h3>
    </div>
);

const FormField = ({ label, name, value, onChange, placeholder, required, type = "text", isTextarea, rows }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
            {label} {required && <span className="text-red-500">*</span>}
        </label>
        {isTextarea ? (
            <textarea
                name={name}
                value={value}
                onChange={onChange}
                rows={rows}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                placeholder={placeholder}
                required={required}
            />
        ) : (
            <input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
                placeholder={placeholder}
                required={required}
            />
        )}
    </div>
);

const FormSelect = ({ label, name, value, onChange, options }) => (
    <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">{label}</label>
        <select
            name={name}
            value={value}
            onChange={onChange}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:border-gray-400"
        >
            {options.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
            ))}
        </select>
    </div>
);

export default ProfilePage;