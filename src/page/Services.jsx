import React from "react";
import { FaCar, FaMapMarkerAlt, FaShieldAlt, FaMoneyCheckAlt, FaTools, FaClock } from "react-icons/fa";

const services = [
  {
    id: 1,
    icon: <FaCar className="text-4xl text-orange-500" />,
    title: "Car Rental",
    description: "Choose from a wide range of premium cars for your travel needs."
  },
  {
    id: 2,
    icon: <FaMapMarkerAlt className="text-4xl text-orange-500" />,
    title: "Pick-Up & Drop",
    description: "Convenient pick-up and drop-off service at your desired locations."
  },
  {
    id: 3,
    icon: <FaShieldAlt className="text-4xl text-orange-500" />,
    title: "Insurance",
    description: "All cars come with full insurance coverage for your peace of mind."
  },
  {
    id: 4,
    icon: <FaMoneyCheckAlt className="text-4xl text-orange-500" />,
    title: "Affordable Prices",
    description: "Competitive pricing with flexible payment options."
  },
  {
    id: 5,
    icon: <FaTools className="text-4xl text-orange-500" />,
    title: "Maintenance & Support",
    description: "We ensure all cars are in perfect condition with regular maintenance."
  },
  {
    id: 6,
    icon: <FaClock className="text-4xl text-orange-500" />,
    title: "24/7 Availability",
    description: "Our services are available around the clock for your convenience."
  },
];

const Services = () => {
  return (
    <div className="bg-gray-50 py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-extrabold text-[#113C3D] text-center mb-12">
          Our Services
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 text-center"
            >
              <div className="flex justify-center mb-4">{service.icon}</div>
              <h3 className="text-2xl font-semibold text-gray-800 mb-2">{service.title}</h3>
              <p className="text-gray-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
