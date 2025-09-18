import React from "react";
import frontend from "../assets/frontend.png";
import backend from "../assets/backend.png";
import fullstack from "../assets/fullstack.png";

const ServicesSection = () => {
  const services = [
    {
      title: "Frontend Development",
      img: frontend,
      desc: "Building responsive and modern UIs using React.js, Tailwind CSS, and animations.",
    },
    {
      title: "Backend Development",
      img: backend,
      desc: "Creating powerful and secure APIs with Node.js, Express, and MongoDB.",
    },
    {
      title: "Full-Stack Projects",
      img: fullstack,
      desc: "End-to-end app development with complete integration of frontend and backend.",
    },
  ];

  return (
    <section
      id="services"
      className="bg-[#1A001A] text-white px-6 md:px-20 py-16"
    >
      <h2 className="text-3xl md:text-4xl font-bold text-center text-purple-400 mb-12">
        My <span className="text-white">Services</span>
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
        {services.map((service, index) => (
          <div
            key={index}
            className="bg-[#2A002A] p-6 rounded-lg shadow-lg hover:scale-105 transition duration-300"
          >
            <img
              src={service.img}
              alt={service.title}
              className="w-20 h-20 mb-4 mx-auto"
            />
            <h3 className="text-xl font-semibold text-center mb-2 text-purple-300">
              {service.title}
            </h3>
            <p className="text-gray-300 text-sm text-center">{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServicesSection;
