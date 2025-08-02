"use client";
import React from "react";
import dynamic from "next/dynamic";
import Image from "next/image";

// Dynamically import react-slick with SSR disabled
const Slider = dynamic(() => import("react-slick"), {
    ssr: false,
});

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const TestimonialsData = [
    {
        id: 1,
        name: "Usman Javed",
        text: "I never knew finding the right university could be this easy! The eligibility report was very accurate, and I loved the location-based filters.",
        img: "https://picsum.photos/101/101",
        delay: 0.2,
    },
    {
        id: 2,
        name: "Sarah Ali",
        text: "This platform made my university search so much easier! and I found the perfect program for me. Highly recommend it!",
        img: "https://picsum.photos/102/102",
        delay: 0.5,
    },
    {
        id: 3,
        name: "Ali Ahmad",
        text: "The filters and AI recommendations helped me narrow down my choices quickly. It was super user-friendly, and now I’m excited about my future!",
        img: "https://picsum.photos/104/104",
        delay: 0.8,
    },
    {
        id: 5,
        name: "Arham Shadiq",
        text: "Such a great tool for any student! The website made applying to universities a breeze by showing me options I hadn’t even considered before.",
        img: "https://picsum.photos/103/103",
        delay: 1.1,
    },
];

const Testimonial = () => {
    const settings = {
        dots: true,
        arrows: false,
        infinite: true,
        speed: 500,
        slidesToScroll: 1,
        autoplaySpeed: 2000,
        cssEase: "linear",
        pauseOnHover: true,
        pauseOnFocus: true,
        responsive: [
            {
                breakpoint: 10000,
                settings: {
                    slidesToShow: 3,
                    slidesToScroll: 1,
                },
            },
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 2,
                    slidesToScroll: 1,
                    initialSlide: 2,
                },
            },
            {
                breakpoint: 640,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1,
                },
            },
        ],
    };

    return (
        <div className="py-14 mb-10">
            <div className="container mx-auto px-4">
                {/* header section */}
                <div className="space-y-4 p-6 text-center max-w-[600px] mx-auto mb-6">
                    <h1 className="uppercase font-semibold text-orange-600">
                        OUR TESTIMONIALS
                    </h1>
                    <p className="font-semibold text-3xl">
                        What Our Users Say About Us
                    </p>
                </div>

                {/* Slider section */}
                <Slider {...settings}>
                    {TestimonialsData.map((item) => (
                        <div key={item.id}>
                            <div className="flex flex-col gap-4 p-8 shadow-lg mx-4 rounded-xl bg-secondary/10">
                                {/* upper section */}
                                <div className="flex justify-start items-center gap-5">
                                    <Image
                                        src={item.img}
                                        alt={item.name}
                                        width={64}
                                        height={64}
                                        className="rounded-full"
                                    />
                                    <div>
                                        <p className="text-xl font-bold text-black/80">
                                            {item.name}
                                        </p>
                                        <p>{item.name}</p>
                                    </div>
                                </div>
                                {/* bottom section */}
                                <div className="py-6 space-y-4">
                                    <p className="text-sm text-gray-500">{item.text}</p>
                                    <p>⭐⭐⭐⭐⭐</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </Slider>
            </div>
        </div>
    );
};

export default Testimonial;
