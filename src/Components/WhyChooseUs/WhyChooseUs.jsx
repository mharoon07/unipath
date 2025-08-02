"use client";
import React from "react";
import { GrYoga } from "react-icons/gr";
import { FaDumbbell } from "react-icons/fa6";
import { GiGymBag } from "react-icons/gi";
import { motion } from "framer-motion";
import { SlideLeft } from "../../utility/animation";

const WhyChooseData = [
    {
        id: 1,
        title: "User-Friendly Interface",
        desc: "Navigate effortlessly with our simple and intuitive platform designed to make your university search smooth and hassle-free.",
        icon: <GrYoga />,
        bgColor: "#0063ff",
        delay: 0.3,
    },
    {
        id: 2,
        title: "Personalized Recommendations",
        desc: "Get a curated list of universities based on your academic profile, preferences, and location, ensuring the best fit for your goals.",
        icon: <FaDumbbell />,
        bgColor: "#73bc00",
        delay: 0.6,
    },
    {
        id: 3,
        title: "AI-Powered Matching",
        desc: "Our smart recommendation engine uses AI to suggest universities tailored to your unique needs, offering a streamlined search experience.",
        icon: <GiGymBag />,
        bgColor: "#fa6400",
        delay: 0.9,
    },
    {
        id: 4,
        title: "Accurate Reports",
        desc: "Receive clear, reliable eligibility reports, helping you understand which universities you qualify for based on your academic background.",
        icon: <GiGymBag />,
        bgColor: "#fe6baa",
        delay: 1.1,
    },
];

const WhyChooseUs = () => {
    return (
        <div className="bg-[#f9fafc]">
            <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                {/* Heading */}
                <div className="space-y-3 text-center max-w-2xl mx-auto mb-10 px-2">
                    <h2 className="uppercase text-orange-600 text-sm font-bold tracking-wide">
                        Why Choose Us
                    </h2>
                    <p className="text-2xl sm:text-3xl font-semibold text-gray-800">
                        Benefits of Choosing Our University Admission Platform
                    </p>
                </div>

                {/* Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {WhyChooseData.map((item) => (
                        <motion.div
                            key={item.id}
                            variants={SlideLeft(item.delay)}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            className="bg-white p-4 sm:p-6 rounded-xl shadow-md space-y-4 text-center"
                        >
                            <div
                                style={{ backgroundColor: item.bgColor }}
                                className="w-12 h-12 rounded-full flex items-center justify-center text-white mx-auto"
                            >
                                <div className="text-xl sm:text-2xl">{item.icon}</div>
                            </div>
                            <h3 className="text-base sm:text-lg font-semibold text-gray-800">
                                {item.title}
                            </h3>
                            <p className="text-sm sm:text-base text-gray-500">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default WhyChooseUs;
