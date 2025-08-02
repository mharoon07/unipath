"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image"; // ✅ Import next/image
import { SlideUp } from "../../utility/animation";
import banner2 from "../../../public/assets/banner2.png"; // ✅ Ensure image is under /public

const Banner = () => {
    const BannerData2 = {
        image: banner2,
        tag: "Smart University Matchmaker!",
        title: "AI-powered recommendations based on your location & preference",
        subtitle:
            "Unlock a personalized university experience with our smart recommendation engine. Based on your academic profile, location, and program preferences, we deliver a curated list of universities that fit your unique criteria. Use filters to refine results by location, institution type, and field of study, making your university search quicker and smarter",
        link: "#",
    };

    return (
        <div className="bg-[#ffffff] pb-14 mx-30">
            <div className="container">
                <div className="grid grid-cols-1 md:grid-cols-2 space-y-6 md:space-y-0">
                    <div className="flex flex-col justify-center text-center md:text-left space-y-4 lg:max-w-[500px]">
                        <motion.p
                            variants={SlideUp(0.5)}
                            initial="hidden"
                            whileInView={"visible"}
                            className="text-sm text-orange-600 font-semibold capitalize"
                        >
                            {BannerData2.tag}
                        </motion.p>
                        <motion.p
                            variants={SlideUp(0.7)}
                            initial="hidden"
                            whileInView={"visible"}
                            className="text-xl lg:text-2xl font-semibold capitalize"
                        >
                            {BannerData2.title}
                        </motion.p>
                        <motion.p
                            variants={SlideUp(0.9)}
                            initial="hidden"
                            whileInView={"visible"}
                            className="text-sm text-slate-500"
                        >
                            {BannerData2.subtitle}
                        </motion.p>
                        <motion.div
                            variants={SlideUp(1.1)}
                            initial="hidden"
                            whileInView={"visible"}
                            className="flex justify-center md:justify-start"
                        >
                            <button className="primary-btn bg-amber-300 px-9 py-4 rounded-4xl !mt-5">
                                Get Started
                            </button>
                        </motion.div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.5 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
                        className="flex justify-start items-center"
                    >
                        <Image
                            src={BannerData2.image}
                            alt="University Match Banner"
                            width={400}
                            height={400}
                            className="object-cover"
                        />
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Banner;
