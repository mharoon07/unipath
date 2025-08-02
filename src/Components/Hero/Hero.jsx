"use client";

import Image from "next/image";
import { FaPlay } from "react-icons/fa";
import { motion } from "framer-motion";
import { SlideRight } from "../../utility/animation";

const Hero = () => {
    return (
        <div className="container mx-auto px-4 flex flex-col-reverse md:flex-row items-center justify-between min-h-[650px] py-10 gap-10 text-center md:text-left">
            {/* Left Content */}
            <div className="space-y-6 w-full md:w-1/2">
                <motion.p
                    variants={SlideRight(0.4)}
                    initial="hidden"
                    animate="visible"
                    className="text-orange-600 uppercase font-semibold text-sm sm:text-base"
                >
                    100% Satisfaction Guarantee
                </motion.p>

                <motion.h1
                    variants={SlideRight(0.6)}
                    initial="hidden"
                    animate="visible"
                    className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight"
                >
                    Dream Admissions<span className="text-yellow-400">, Easy!</span>
                </motion.h1>

                <motion.p
                    variants={SlideRight(0.8)}
                    initial="hidden"
                    animate="visible"
                    className="text-gray-600 text-sm sm:text-base"
                >
                    Your dream admission, one click away!
                    <br />
                    Track universities, effortlessly.
                </motion.p>

                <motion.div
                    variants={SlideRight(1.0)}
                    initial="hidden"
                    animate="visible"
                    className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start items-center pt-4"
                >
                    <button className="bg-yellow-400 text-white px-6 py-3 rounded-full hover:bg-yellow-500 transition w-full sm:w-auto">
                        Get Started
                    </button>
                    <button className="flex items-center gap-2 font-semibold text-blue-600 hover:text-blue-800 transition">
                        <span className="w-10 h-10 bg-blue-100 rounded-full flex justify-center items-center">
                            <FaPlay className="text-blue-600" />
                        </span>
                        See how it works
                    </button>
                </motion.div>
            </div>

            {/* Right Image */}
            <motion.div
                initial={{ opacity: 0, x: 200 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.7 }}
                className="w-full md:w-1/2 flex justify-center"
            >
                <Image
                    src="/assets/hero.png"
                    alt="Student"
                    width={450}
                    height={450}
                    className="rounded-lg object-cover max-w-full h-auto"
                    priority
                />
            </motion.div>
        </div>
    );
};

export default Hero;
