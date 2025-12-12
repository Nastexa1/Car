import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-black text-gray-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        
        {/* Logo & Description */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold text-orange-400">CarRental</h2>
          <p className="text-gray-300">
            Fast and easy car rentals. Choose your dream car and enjoy premium service.
          </p>
          <div className="flex gap-4 mt-4">
            <FaFacebookF className="hover:text-orange-400 cursor-pointer" />
            <FaTwitter className="hover:text-orange-400 cursor-pointer" />
            <FaInstagram className="hover:text-orange-400 cursor-pointer" />
            <FaLinkedinIn className="hover:text-orange-400 cursor-pointer" />
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-orange-400 transition">Home</a></li>
            <li><a href="#" className="hover:text-orange-400 transition">About</a></li>
            <li><a href="#" className="hover:text-orange-400 transition">Cars</a></li>
            <li><a href="#" className="hover:text-orange-400 transition">Services</a></li>
            <li><a href="#" className="hover:text-orange-400 transition">Contact</a></li>
          </ul>
        </div>

        {/* Services */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white">Our Services</h3>
          <ul className="space-y-2">
            <li><a href="#" className="hover:text-orange-400 transition">Car Rental</a></li>
            <li><a href="#" className="hover:text-orange-400 transition">Luxury Cars</a></li>
            <li><a href="#" className="hover:text-orange-400 transition">Airport Pickup</a></li>
            <li><a href="#" className="hover:text-orange-400 transition">24/7 Support</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div className="space-y-4">
          <h3 className="text-xl font-semibold text-white">Contact Info</h3>
          <p>123 Main Street, City, Country</p>
          <p>+123 456 7890</p>
          <p>info@carrental.com</p>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-400">
        © 2025 CarRental. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
