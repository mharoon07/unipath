"use client";

import React, { useEffect } from "react";
import { FaComputer, FaBook } from "react-icons/fa6";
import AOS from "aos";
import "aos/dist/aos.css";

const subjectList = [
    {
        id: 1,
        name: "AI-Recommendation",
        icon: <FaComputer />,
        color: "#0063ff",
        delay: 200,
    },
    {
        id: 2,
        name: "University Ranking",
        icon: <FaBook />,
        color: "#00c986",
        delay: 300,
    },
    {
        id: 3,
        name: "Test Preparation",
        icon: <FaComputer />,
        color: "#922aee",
        delay: 400,
    },
    {
        id: 4,
        name: "Admission Deadlines",
        icon: <FaBook />,
        color: "#ea7516",
        delay: 500,
    },
    {
        id: 5,
        name: "Uni-Fee Structure",
        icon: <FaBook />,
        color: "#075267",
        delay: 600,
    },
    {
        id: 6,
        name: "Uni-Event Calendar",
        icon: <FaBook />,
        color: "#986d1d",
        delay: 700,
    },
    {
        id: 7,
        name: "Our Community",
        icon: <FaBook />,
        color: "#b93838",
        delay: 800,
    },
    {
        id: 8,
        name: "See all",
        icon: <FaBook />,
        color: "#464646",
        delay: 900,
    },
];

const SubjectCard = () => {
    useEffect(() => {
        AOS.init({
            duration: 1000,
            easing: "ease-out",
            once: true,
        });
    }, []);

    return (
        <div className="px-4 sm:px-6 md:px-12 py-10 md:py-20">
            {/* Header */}
            <div className="space-y-3 text-center max-w-xl mx-auto mb-8 px-2">
                <h1 className="uppercase font-semibold text-orange-500 text-sm sm:text-base">
                    Our Services
                </h1>
                <p className="font-bold text-xl sm:text-3xl leading-snug">
                    Simplifying Your University Admission Journey
                </p>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
                {subjectList.map((subject) => (
                    <div
                        key={subject.id}
                        data-aos="fade-right"
                        data-aos-delay={subject.delay}
                        className="border rounded-lg border-secondary/20 p-4 flex items-center gap-4 hover:scale-[1.03] hover:shadow-lg duration-200 cursor-pointer bg-white"
                    >
                        <div
                            style={{
                                color: subject.color,
                                backgroundColor: `${subject.color}20`,
                            }}
                            className="w-10 h-10 rounded-md flex justify-center items-center text-lg"
                        >
                            {subject.icon}
                        </div>
                        <p className="text-sm sm:text-base font-medium">{subject.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default SubjectCard;
