import React from "react";
import img from "../assets/img.png";
import { Typewriter } from "react-simple-typewriter";

const HeroSection = () => {
  return (
    <section className="w-full overflow-hidden bg-[#1A001A] text-white min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-12">
      {/* Left: Text */}
      <div className="md:w-1/2 text-center md:text-left">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">Hello, It's Me</h1>

        <h2 className="text-2xl md:text-4xl font-semibold text-purple-400">
          I'm a{" "}
          <span className="text-purple-400">
            <Typewriter
              words={["MERN Stack Developer"]}
              loop={true}
              cursor
              cursorStyle="|"
              typeSpeed={80}
              deleteSpeed={50}
              delaySpeed={1500}
            />
          </span>
        </h2>

        <p className="mt-4 text-gray-300">
          Passionate about building full-stack web applications with modern
          technologies. Turning ideas into reality with clean code.
        </p>

        <div className="mt-6">
          <a
            href="/resume.pdf"
            download
            className="bg-[#B300B3] hover:bg-[#800080] text-white !text-white px-6 py-3 rounded-full font-semibold transition duration-300 ease-in-out shadow-lg"
          >
            Download CV
          </a>
        </div>
      </div>

      {/* Right: Final Styled Image */}
      <div className="md:w-1/2 mt-12 md:mt-0 flex justify-center">
        <img
          src={img}
          alt="Profile"
          className="w-[550px] h-[550px] object-contain"
        />
      </div>
    </section>
  );
};

export default HeroSection;
