"use client";

import React, { useState, useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import {
    FaUser,
    FaEnvelope,
    FaRegCommentDots,
    FaCheckCircle,
    FaTimesCircle,
} from "react-icons/fa";

const ContactUs = () => {
    const [formSubmitted, setFormSubmitted] = useState(false);
    const [formError, setFormError] = useState(false);

    useEffect(() => {
        AOS.init({ duration: 800, once: true });
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const isSuccess = Math.random() > 0.2;
        if (isSuccess) {
            setFormSubmitted(true);
            setFormError(false);
        } else {
            setFormError(true);
            setFormSubmitted(false);
        }
        setTimeout(() => {
            setFormSubmitted(false);
            setFormError(false);
        }, 4000);
    };

    return (
        <div className="min-h-[60vh] bg-gradient-to-br from-blue-50 to-blue-200 flex items-center justify-center p-6">
            <div className="bg-white shadow-2xl rounded-3xl p-10 max-w-3xl w-full">
                {/* Header */}
                <h1
                    className="text-4xl font-extrabold text-gray-800 mb-4 text-center"
                    data-aos="fade-down"
                >
                    Get in Touch
                </h1>
                <p
                    className="text-gray-600 text-base text-center mb-8"
                    data-aos="fade-up"
                    data-aos-delay="200"
                >
                    We'd love to hear from you! Fill out the form below, and we'll get
                    back to you soon.
                </p>

                {/* Notifications */}
                {formSubmitted && (
                    <div
                        className="bg-green-100 text-green-700 p-4 rounded-lg mb-6 flex items-center gap-2"
                        data-aos="zoom-in"
                    >
                        <FaCheckCircle /> Your message has been sent successfully!
                    </div>
                )}
                {formError && (
                    <div
                        className="bg-red-100 text-red-700 p-4 rounded-lg mb-6 flex items-center gap-2"
                        data-aos="zoom-in"
                    >
                        <FaTimesCircle /> Oops! Something went wrong. Please try again.
                    </div>
                )}

                {/* Form */}
                <form
                    className="space-y-6"
                    onSubmit={handleSubmit}
                    data-aos="fade-up"
                    data-aos-delay="400"
                >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">
                                Your Name
                            </label>
                            <div className="flex items-center bg-gray-100 border border-gray-300 rounded-lg p-3">
                                <FaUser className="text-gray-500 mr-2" />
                                <input
                                    type="text"
                                    className="w-full bg-transparent focus:outline-none"
                                    placeholder="Enter your name"
                                    required
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-gray-700 font-medium mb-1">
                                Your Email
                            </label>
                            <div className="flex items-center bg-gray-100 border border-gray-300 rounded-lg p-3">
                                <FaEnvelope className="text-gray-500 mr-2" />
                                <input
                                    type="email"
                                    className="w-full bg-transparent focus:outline-none"
                                    placeholder="Enter your email"
                                    required
                                />
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">
                            Subject
                        </label>
                        <div className="flex items-center bg-gray-100 border border-gray-300 rounded-lg p-3">
                            <FaRegCommentDots className="text-gray-500 mr-2" />
                            <input
                                type="text"
                                className="w-full bg-transparent focus:outline-none"
                                placeholder="Enter subject"
                                required
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-gray-700 font-medium mb-1">
                            Message
                        </label>
                        <textarea
                            className="w-full p-3 bg-gray-100 border border-gray-300 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-300"
                            rows="4"
                            placeholder="Enter your message"
                            required
                        ></textarea>
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-blue-500 text-white font-bold py-3 rounded-lg shadow-lg transition-all duration-300 hover:bg-blue-600 hover:scale-105"
                        data-aos="zoom-in"
                        data-aos-delay="600"
                    >
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ContactUs;
