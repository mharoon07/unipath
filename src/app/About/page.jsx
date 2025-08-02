"use client";

import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { FaBullseye, FaLightbulb, FaUsers } from "react-icons/fa";

const About = () => {
    useEffect(() => {
        AOS.init({ duration: 800, once: true });
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-white to-white flex items-center justify-center p-8">
            <div className="bg-white rounded-3xl p-10 max-w-6xl w-full">
                {/* Header */}
                <h1
                    className="text-5xl font-extrabold text-gray-800 mb-6 text-center hover:text-blue-600 hover:scale-105 transition"
                    data-aos="fade-down"
                >
                    About UniPath
                </h1>
                <p
                    className="text-gray-600 text-lg text-center mb-12 hover:text-blue-600 hover:scale-105 transition"
                    data-aos="fade-up"
                    data-aos-delay="200"
                >
                    UniPath is a comprehensive solution for students in Punjab Province,
                    simplifying the university admission process with AI-driven
                    recommendations, program comparisons, and real-time guidance.
                </p>

                {/* Mission and Vision */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    <div
                        className="bg-blue-100 p-6 rounded-lg shadow-lg hover:scale-105 hover:shadow-xl hover:bg-blue-200 transition"
                        data-aos="fade-right"
                        data-aos-delay="200"
                    >
                        <FaBullseye className="text-4xl text-blue-600 mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Our Mission</h2>
                        <p className="text-gray-700">
                            To empower students by providing them with the tools and
                            information needed to make informed decisions about their academic
                            future.
                        </p>
                    </div>
                    <div
                        className="bg-green-100 p-6 rounded-lg shadow-lg hover:scale-105 hover:shadow-xl hover:bg-green-200 transition"
                        data-aos="fade-left"
                        data-aos-delay="400"
                    >
                        <FaLightbulb className="text-4xl text-green-600 mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">Our Vision</h2>
                        <p className="text-gray-700">
                            To create a centralized platform that bridges the gap between
                            students and universities, making higher education accessible to
                            all.
                        </p>
                    </div>
                </div>

                {/* Features Section */}
                <div className="mb-12" data-aos="fade-up" data-aos-delay="600">
                    <h2 className="text-3xl font-bold text-gray-800 mb-4 text-center hover:text-blue-600 hover:scale-105 transition">
                        Key Features
                    </h2>
                    <ul className="list-disc list-inside text-gray-700 space-y-2">
                        {[
                            "AI-driven university recommendations based on academic records.",
                            "Comprehensive program comparison tools with tuition fee insights.",
                            "Real-time chatbot assistance for admission-related queries.",
                            "Language proficiency support and career path guidance.",
                            "Collaboration and discussion forums for peer interaction.",
                        ].map((feature, index) => (
                            <li
                                key={index}
                                className="p-2 rounded-lg hover:scale-105 hover:bg-gray-100 hover:text-blue-600 transition"
                                data-aos="fade-up"
                                data-aos-delay={700 + index * 100}
                            >
                                {feature}
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Team Section */}
                <div className="text-center">
                    <h2
                        className="text-3xl font-bold text-gray-800 mb-6 hover:text-blue-600 hover:scale-105 transition"
                        data-aos="fade-up"
                        data-aos-delay="900"
                    >
                        Meet the Team
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            { name: "Mr. Shehroz Tariq", role: "Supervisor", delay: 1000 },
                            { name: "Muhammad Hassan Tariq", role: "Lead Developer", delay: 1100 },
                            { name: "Muhammad Saim", role: "Co-Developer", delay: 1200 },
                        ].map((member, idx) => (
                            <div
                                key={idx}
                                className="bg-white shadow-lg rounded-lg p-6 text-center hover:scale-105 hover:shadow-xl hover:bg-blue-100 transition"
                                data-aos="zoom-in"
                                data-aos-delay={member.delay}
                            >
                                <h3 className="text-xl font-bold text-gray-800">{member.name}</h3>
                                <p className="text-gray-600">{member.role}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default About;
