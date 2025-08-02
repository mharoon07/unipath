"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { MdComputer, MdMenu } from "react-icons/md";
import { motion } from "framer-motion";
import { useAuth } from "@/Context/AuthenticationContext";

const NavbarMenu = [
    { id: 1, title: "Home", link: "/Home" },
    { id: 2, title: "Recommendation", link: "/Recommendation" },
    { id: 3, title: "Preprations", link: "/Preprations" },
    { id: 4, title: "Contact Us", link: "/Contact" },
    { id: 5, title: "About Us", link: "/About" },
];

const ResponsiveMenu = ({ isOpen, closeMenu, user, logout, router }) => {
    if (!isOpen) return null;

    return (
        <div className="lg:hidden px-4 pb-4 space-y-4 bg-white shadow-md border-t">
            <ul className="space-y-2">
                {NavbarMenu.map((item) => (
                    <li key={item.id}>
                        <Link
                            href={item.link}
                            onClick={closeMenu}
                            className="block text-gray-700 font-semibold py-2 hover:text-blue-600"
                        >
                            {item.title}
                        </Link>
                    </li>
                ))}
            </ul>

            <div className="space-y-2">
                {user ? (
                    <>
                        <p className="text-gray-700 font-medium">Welcome, {user.name}</p>
                        <button
                            onClick={() => {
                                logout();
                                closeMenu();
                            }}
                            className="block w-full text-red-500 font-semibold py-2 hover:text-red-600"
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <button
                            onClick={() => {
                                router.push("/Signin");
                                closeMenu();
                            }}
                            className="block w-full text-gray-800 font-semibold py-2 hover:text-blue-600"
                        >
                            Sign In
                        </button>
                        <button
                            onClick={() => {
                                router.push("/Register");
                                closeMenu();
                            }}
                            className="block w-full text-white bg-blue-600 font-semibold rounded-md px-4 py-2 text-center hover:bg-blue-700"
                        >
                            Register
                        </button>
                    </>
                )}
            </div>
        </div>
    );
};

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();
    const router = useRouter();
    const { user, logout } = useAuth();

    return (
        <>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
            >
                <div className="container mx-auto flex justify-between items-center py-4 px-4 sm:px-6 md:px-8">
                    {/* Logo */}
                    <div className="text-2xl flex items-center gap-2 font-bold">
                        <MdComputer className="text-3xl text-secondary" />
                        <p>Uni-Path</p>
                    </div>

                    {/* Desktop Nav */}
                    <div className="hidden lg:block">
                        <ul className="flex items-center gap-6 md:gap-8">
                            {NavbarMenu.map((item) => (
                                <li key={item.id}>
                                    <Link
                                        href={item.link}
                                        className={`inline-block text-gray-600 text-sm md:text-base py-1 px-2 md:px-3 font-semibold transition-all duration-300 hover:text-blue-600 ${pathname === item.link ? "text-blue-600" : ""
                                            }`}
                                    >
                                        {item.title}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Desktop Auth Buttons */}
                    <div className="hidden lg:flex space-x-4 items-center">
                        {user ? (
                            <>
                                <span className="text-gray-700 font-semibold text-sm">
                                    <a href="/profile">

                                        {user.name}
                                    </a>
                                </span>
                                <button
                                    onClick={logout}
                                    className="text-red-500 font-medium hover:text-red-600"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <button
                                    onClick={() => router.push("/Signin")}
                                    className="font-semibold text-gray-800 text-sm md:text-base hover:text-blue-600"
                                >
                                    Sign In
                                </button>
                                <button
                                    onClick={() => router.push("/Register")}
                                    className="text-white bg-blue-600 font-semibold rounded-md px-4 py-2 hover:bg-blue-700"
                                >
                                    Register
                                </button>
                            </>
                        )}
                    </div>

                    {/* Mobile Menu Icon */}
                    <div className="lg:hidden" onClick={() => setIsOpen(!isOpen)}>
                        <MdMenu className="text-3xl sm:text-4xl cursor-pointer" />
                    </div>
                </div>
            </motion.div>

            {/* Mobile Menu */}
            <ResponsiveMenu
                isOpen={isOpen}
                closeMenu={() => setIsOpen(false)}
                user={user}
                logout={logout}
                router={router}
            />
        </>
    );
};

export default Navbar;
