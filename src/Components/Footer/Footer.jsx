import React from "react";
import Link from "next/link";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";
import { HiLocationMarker } from "react-icons/hi";
import { MdComputer } from "react-icons/md";

const Footer = () => {
    return (
        <div
            className="rounded-t-3xl"
            style={{
                backgroundImage: 'url("/assets/footer.jpg")',
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                backgroundPosition: "bottom center",
            }}
        >
            <div className="bg-primary/5">
                <div className="container mx-auto px-4">
                    <div className="grid md:grid-cols-4 md:gap-4 py-5 border-t-2 border-gray-300/10 text-black">
                        {/* Brand Info */}
                        <div className="py-8 px-4 space-y-4">
                            <div className="text-2xl flex items-center gap-2 font-bold uppercase">
                                <MdComputer className="text-secondary text-4xl" />
                                <p>Uni-Path</p>
                            </div>
                            <p>
                                "Uni-Path" is a smart platform that helps students easily track
                                admissions, deadlines, and merit lists for Punjab universities all in one place!
                            </p>
                            <div className="flex items-center justify-start gap-5 mt-6">
                                <a href="#" className="hover:text-secondary duration-200">
                                    <HiLocationMarker className="text-3xl" />
                                </a>
                                <a href="#" className="hover:text-secondary duration-200">
                                    <FaInstagram className="text-3xl" />
                                </a>
                                <a href="#" className="hover:text-secondary duration-200">
                                    <FaFacebook className="text-3xl" />
                                </a>
                                <a href="#" className="hover:text-secondary duration-200">
                                    <FaLinkedin className="text-3xl" />
                                </a>
                            </div>
                        </div>

                        {/* Footer Links */}
                        <div className="grid grid-cols-2 md:grid-cols-3 md:col-span-3 md:ml-14">
                            {["Important Links", "Resources", "Company Links"].map((sectionTitle, idx) => (
                                <div key={idx} className="py-8 px-4">
                                    <h1 className="text-xl font-bold mb-5">{sectionTitle}</h1>
                                    <ul className="flex flex-col gap-3">
                                        <li>
                                            <Link href="/" className="hover:text-secondary duration-200">
                                                Home
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/about" className="hover:text-secondary duration-200">
                                                About
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/services" className="hover:text-secondary duration-200">
                                                Services
                                            </Link>
                                        </li>
                                        <li>
                                            <Link href="/adminpanel" className="hover:text-secondary duration-200">
                                                Login
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Copyright */}
                    <div className="mt-8">
                        <div className="text-center py-6 border-t-2 border-gray-800/10">
                            <span className="text-sm text-black/60">
                                © Copyright 2025 Uni-Path
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Footer;
