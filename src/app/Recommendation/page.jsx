"use client"
import React, { useState, useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

const Recommendations = () => {
    const [results] = useState([
        { id: 1, university: "Punjab University", program: "BSc Computer Science", eligibilityScore: 85, fees: 50000, ranking: 4 },
        { id: 2, university: "LUMS", program: "BSc Artificial Intelligence", eligibilityScore: 90, fees: 120000, ranking: 5 },
        { id: 3, university: "FAST-NU", program: "BS Data Science", eligibilityScore: 80, fees: 80000, ranking: 4.5 },
        { id: 4, university: "GIKI", program: "BS Electrical Engineering", eligibilityScore: 88, fees: 150000, ranking: 4.8 },
        { id: 5, university: "COMSATS", program: "BS Software Engineering", eligibilityScore: 82, fees: 70000, ranking: 4.2 },
        { id: 6, university: "UET Lahore", program: "BS Mechanical Engineering", eligibilityScore: 78, fees: 60000, ranking: 4.1 },
        { id: 7, university: "NUST", program: "BS Cyber Security", eligibilityScore: 92, fees: 130000, ranking: 5 },
        { id: 8, university: "ITU", program: "BS Data Science", eligibilityScore: 84, fees: 75000, ranking: 4.3 },
        { id: 9, university: "BNU", program: "BS Media Studies", eligibilityScore: 75, fees: 65000, ranking: 3.9 }
    ]);

    useEffect(() => {
        AOS.init({ duration: 800, once: true });
    }, []);

    const handleButtonClick = () => {
        alert('More details coming soon!');
    };

    return (
        <div className="flex flex-col items-center p-8 bg-gray-100 min-h-screen">
            <h1 className="text-4xl font-bold mb-6">University Recommendation System</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
                {results.map((result) => (
                    <div
                        key={result.id}
                        className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300"
                        data-aos="fade-up"
                    >
                        <h3 className="text-2xl font-bold mb-2">{result.university}</h3>
                        <p className="text-sm text-gray-600 mb-1">Program: {result.program}</p>
                        <p className="text-sm text-gray-600 mb-1">Eligibility Score: {result.eligibilityScore}%</p>
                        <p className="text-sm text-gray-600 mb-1">Fees: PKR {result.fees}</p>
                        <p className="text-sm text-gray-600 mb-1">Ranking: {result.ranking} / 5</p>
                        <button
                            className="mt-4 w-full bg-blue-500 text-white py-2 px-4 rounded hover:bg-blue-600 transition-colors"
                            onClick={handleButtonClick}
                        >
                            Learn More
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Recommendations;
