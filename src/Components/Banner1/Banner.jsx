"use client";
import React from "react";
import { motion } from "framer-motion";
import { SlideUp } from "../../utility/animation";
import Image from "next/image";
import banner1 from "../../../public/assets/banner1.png";  

const Banner = () => {
    const BannerData = {
        image: banner1,
        tag: "Find Your Perfect University Match!",
        title: "AI-Powered Recommendations for Your Perfect University Match",
        subtitle:
            "Our web-based app analyzes your academic info and preferences, compares them with top universities' criteria, and provides a personalized eligibility report. Featuring AI-powered recommendations, smart filters, and a simple, intuitive interface—helping you make informed decisions about your future",
        link: "#",
    };

    return (
        <div className="bg-[#ffffff] pb-14 mx-30">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0">
                    {/* Banner Image section */}
                    <div className="flex justify-start items-center">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
                        >
                            <Image
                                src={BannerData.image}
                                alt="Banner"
                                className="w-[400px] h-full object-cover"
                                width={400} // Specify the width
                                height={300} // Specify the height
                            />
                        </motion.div>
                    </div>
                    {/* Banner text section */}
                    <div className="flex flex-col justify-center text-center md:text-left space-y-4 lg:max-w-[500px]">
                        <motion.p
                            variants={SlideUp(0.5)}
                            initial="hidden"
                            whileInView={"visible"}
                            className="text-sm text-orange-600 font-semibold capitalize"
                        >
                            {BannerData.tag}
                        </motion.p>
                        <motion.p
                            variants={SlideUp(0.7)}
                            initial="hidden"
                            whileInView={"visible"}
                            className="text-xl lg:text-2xl font-semibold capitalize"
                        >
                            {BannerData.title}
                        </motion.p>
                        <motion.p
                            variants={SlideUp(0.9)}
                            initial="hidden"
                            whileInView={"visible"}
                            className="text-sm text-slate-500"
                        >
                            {BannerData.subtitle}
                        </motion.p>
                        <motion.div
                            variants={SlideUp(1.1)}
                            initial="hidden"
                            whileInView={"visible"}
                            className="flex justify-center md:justify-start"
                        >
                            <button className="primary-btn bg-amber-300 px-9 py-4 rounded-4xl !mt-5">Get Started</button>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;
