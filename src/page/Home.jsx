import React from 'react';
import About from './About';
import Cars from './Cars';
import Services from './Services';
import Contact from './Contact';
import Footer from './Footer';

const CAR_IMAGE_URL = "https://images.pexels.com/photos/93652/pexels-photo-93652.jpeg?_gl=1*e3rx24*_ga*ODQwNjQ1Mjg2LjE3NjU1MjA1NTY.*_ga_8JE65Q40S6*czE3NjU1MjMyMDkkbzIkZzEkdDE3NjU1MjQ4NTckajE3JGwwJGgw";

const Home = () => {
  return <>
    <div className="bg-white min-h-screen pt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center">

        {/* LEFT SIDE: TEXT & FORM */}
        <div className="lg:w-1/2 p-8 -mt-8 space-y-8 text-left lg:text-left">
          <h1 className="text-5xl  font-extrabold text-black leading-tight">
            Fast And Easy Way  To Rent A Car
          </h1>
          <p className="text-gray-600 text-base max-w-md">
            Sed volutpat sed nunc vel porttitor. Fusce placerat aliquam dolor non pretium. Vestibulum ante ipsum primis in faucibus orci luctus et ultrices posuere.
          </p>

          {/* SEARCH FORM */}
          <div className="bg-white p-6 shadow-xl rounded-lg border border-gray-100">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-500">Select Your Car Type</label>
                <input
                  type="text"
                  placeholder="Jeep-Diesel-Model-2021"
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-[#FF7F4B] focus:border-[#FF7F4B] placeholder-gray-700 font-medium"
                  defaultValue="Jeep-Diesel-Model-2021"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-500">Where to Pick-Up</label>
                <input
                  type="text"
                  placeholder="201 S Clinton St #166, Iowa City"
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-[#FF7F4B] focus:border-[#FF7F4B] placeholder-gray-700 font-medium"
                  defaultValue="201 S Clinton St #166, Iowa City"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-500">Date of Pick Up/Time</label>
                <input
                  type="text"
                  placeholder="15-March-2023, 11:00 AM"
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-[#FF7F4B] focus:border-[#FF7F4B] placeholder-gray-700 font-medium"
                  defaultValue="15-March-2023, 11:00 AM"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-gray-500">Date of Drop off/Time</label>
                <input
                  type="text"
                  placeholder="16-March-2023, 12:00 PM"
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-[#FF7F4B] focus:border-[#FF7F4B] placeholder-gray-700 font-medium"
                  defaultValue="16-March-2023, 12:00 PM"
                />
              </div>
            </div>
            <button className="mt-6 w-full md:w-auto px-10 py-3 bg-[#FF7F4B] text-white font-bold rounded-lg hover:bg-orange-600 transition duration-300 shadow-md shadow-[#FF7F4B]/50">
              Search
            </button>
          </div>
        </div>

        {/* RIGHT SIDE: CAR IMAGE */}
        <div className="lg:w-1/2 w-full mt-12 lg:mt-0 flex justify-center lg:justify-end">
          <img 
            src={CAR_IMAGE_URL} 
            alt="Car Rental" 
            className="relative -mt-15 z-10 w-full max-w-md lg:max-w-none rounded-2xl shadow-2xl object-cover"
            style={{ transform: 'translateY(10px)' }}
          />
        </div>

      </div>
    </div>
  <About/>
  <Cars/>
  <Services/>
  <Contact/>
  <Footer/>
  </>
};

export default Home;
