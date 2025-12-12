import React from "react";

// Sawirka About
const ABOUT_IMAGE_URL = "https://images.pexels.com/photos/4756885/pexels-photo-4756885.jpeg?_gl=1*1an075u*_ga*ODQwNjQ1Mjg2LjE3NjU1MjA1NTY.*_ga_8JE65Q40S6*czE3NjU1MjMyMDkkbzIkZzEkdDE3NjU1MjUxNzEkajYwJGwwJGgw";

const About = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center gap-12">
        
        {/* LEFT SIDE: IMAGE */}
        <div className="lg:w-1/2 w-full flex justify-center lg:justify-start">
          <img 
            src={ABOUT_IMAGE_URL} 
            alt="About Us" 
            className="rounded-3xl shadow-2xl w-full max-w-md lg:max-w-none object-cover"
          />
        </div>

        {/* RIGHT SIDE: TEXT */}
        <div className="lg:w-1/2 w-full space-y-6 text-center lg:text-left">
          <h2 className="text-4xl font-extrabold text-[#113C3D]">About Our Car Rental</h2>
          <p className="text-gray-600 text-lg">
            We provide top-notch car rental services to ensure your journey is comfortable, safe, and fast. 
            Our fleet includes a wide range of premium cars to suit your style and needs. Whether it's a business trip or a weekend getaway, we have you covered.
          </p>
          <p className="text-gray-600 text-lg">
            Our professional team is dedicated to delivering excellent customer service and maintaining our vehicles to the highest standards. Experience luxury, convenience, and peace of mind when you rent with us.
          </p>
          <button className="mt-4 px-8 py-3 bg-[#FF7F4B] text-white font-bold rounded-lg hover:bg-orange-600 transition shadow-md">
            Learn More
          </button>
        </div>
      </div>
    </div>
  );
};

export default About;
