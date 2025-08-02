"use client";
import React, { useEffect, useState } from "react";
import CountUp from "react-countup";

const stats = [
    { label: "Registered Universities", end: 898 },
    { label: "Programs Offered", end: 200, suffix: "+" },
    { label: "AI-Recommendations", end: 50000 },
    { label: "Active Students", end: 5000, suffix: "+" },
];

const NumberCounter = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        // Ensures client-side rendering
        setMounted(true);
    }, []);

    if (!mounted) return null; // Prevent SSR mismatch

    return (
        <div className="bg-blue-600 text-white py-6">
            <div className="container mx-auto flex justify-center items-center">
                <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-12">
                    {stats.map((stat, index) => (
                        <div key={index} className="flex flex-col items-center px-10">
                            <p className="text-4xl font-bold">
                                <CountUp
                                    start={0}
                                    end={stat.end}
                                    duration={3}
                                    separator=","
                                    suffix={stat.suffix || ""}
                                    enableScrollSpy={true}
                                    scrollSpyOnce={true}
                                />
                            </p>
                            <p className="text-sm">{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default NumberCounter;
