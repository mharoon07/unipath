import React from "react";
import NavbarBanner from "@/Components/Navbar/NavbarBanner";
import Hero from "@/Components/Hero/Hero";
import NumberCounter from "@/Components/NumberCount/NumberCount";
import WhyChooseUs from "@/components/WhyChooseUs/WhyChooseUs";
import Banner from "@/Components/Banner1/Banner";
import Banner2 from "@/Components/Banner2/Banner";
import SubjectCard from "@/Components/SubjectCard/SubjectCard"
import Testimonial from "@/Components/Testimonial/Testimonial"
const Home = () => {
    return (
        <div  >
            {/* <div className="border border-amber-950">

            </div>
            <div className="border border-amber-950">

            </div>
            <div className="border border-amber-950">

            </div>
            <div className="border border-amber-950">

            </div>
            <div className="border border-amber-950">

            </div>
            <div className="border border-amber-950">

            </div> */}
          
            <Hero />
            <NumberCounter />
            <WhyChooseUs />
            <Banner />
            <Banner2 />
            <SubjectCard />
            <Testimonial />
        </div>
    );
};

export default Home;
