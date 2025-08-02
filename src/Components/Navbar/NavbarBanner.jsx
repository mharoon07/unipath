"use client";

import React from "react";
import { motion } from "framer-motion";

const NavbarBanner = () => {
    const [isOpen, setIsOpen] = React.useState(true);

    return (
        isOpen && (
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="bg-yellow-400 text-sm md:text-base text-center font-semibold p-2 sm:p-1 hidden sm:block relative"
            >
                Ready to begin your university admission journey? & get personalized guidance
                <a href="/Login" className="text-secondary ml-2 hover:underline">
                    Log in now!
                </a>
                <div
                    className="absolute top-1/2 right-4 sm:right-10 cursor-pointer -translate-y-1/2 text-lg"
                    onClick={() => setIsOpen(false)}
                >
                    ×
                </div>
            </motion.div>
        )
    );
};

export default NavbarBanner;
