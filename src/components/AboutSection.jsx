import React, { useEffect } from "react";
import img from "../assets/img.png";
import AOS from 'aos';
import 'aos/dist/aos.css';

const AboutSection = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <section
      id="about"
      className="bg-[#1A001A] text-white px-6 md:px-20 py-16 flex flex-col md:flex-row items-center justify-between"
    >
      {/* Left: Image */}
      <div className="md:w-1/2 flex justify-center mb-10 md:mb-0">
        <img
          src={img}
          alt="About"
          className="w-[550px] h-[550px] object-contain"
          data-aos="fade-right"
        />
      </div>

      {/* Right: Text */}
      <div className="md:w-1/2 text-center md:text-left" data-aos="fade-left">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-purple-400">
          About <span className="text-white">Me</span>
        </h2>
        <p className="text-gray-300 mb-6">
          I'm a passionate MERN Stack Developer currently pursuing my Bachelor's in Computer Science. I love building user-friendly, responsive websites and working on real-world projects.
          I'm also exploring new technologies like Redux Toolkit, Tailwind CSS, and real-time apps with WebSockets.
          Currently, I'm polishing my skills through internship projects and building my own portfolio website.
          My goal is to grow as a Full Stack Developer and contribute to innovative projects.
        </p>
        <a
          href="#"
          className="inline-block bg-[#B300B3] hover:bg-[#800080] text-white px-6 py-3 rounded-full font-medium transition"
        >
          Read More
        </a>
      </div>
    </section>
  );
};

export default AboutSection;
