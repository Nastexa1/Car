import React from "react";
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from "react-icons/fa";

const Contact = () => {
  return (
    <div className="bg-gray-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-extrabold text-[#113C3D] text-center mb-12">
          Contact Us
        </h2>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Contact Info */}
          <div className="space-y-8">
            <div className="flex items-center gap-4">
              <FaMapMarkerAlt className="text-orange-500 text-3xl" />
              <div>
                <h4 className="text-xl font-semibold text-gray-800">Our Address</h4>
                <p className="text-gray-600">123 Main Street, City, Country</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaPhoneAlt className="text-orange-500 text-3xl" />
              <div>
                <h4 className="text-xl font-semibold text-gray-800">Phone</h4>
                <p className="text-gray-600">+123 456 7890</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <FaEnvelope className="text-orange-500 text-3xl" />
              <div>
                <h4 className="text-xl font-semibold text-gray-800">Email</h4>
                <p className="text-gray-600">info@carrental.com</p>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-white p-8 rounded-2xl shadow-lg">
            <form className="space-y-6">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Name</label>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-orange-400 focus:border-orange-400"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email</label>
                <input
                  type="email"
                  placeholder="Your Email"
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-orange-400 focus:border-orange-400"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Message</label>
                <textarea
                  placeholder="Your Message"
                  className="w-full p-3 border border-gray-300 rounded-md focus:ring-orange-400 focus:border-orange-400"
                  rows={5}
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full px-6 py-3 bg-orange-500 text-white font-bold rounded-lg hover:bg-orange-600 transition duration-300"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
