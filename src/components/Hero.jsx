import profile from "../assets/profile.jpeg";
import resume from "../assets/Resume.pdf";

import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

function Hero() {
  return (
    <section
      id="home"
      className="min-h-screen bg-black text-white flex items-center justify-center px-6"
    >
      <div className="max-w-7xl w-full grid md:grid-cols-2 gap-10 items-center">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <p className="text-cyan-400 text-lg mb-3">
            Hello, I'm
          </p>

          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            Nissankararao Madhu Sri
          </h1>

          {/* Typing Animation */}
          <div className="text-2xl md:text-3xl text-gray-300 mt-4 font-semibold">

            <TypeAnimation
              sequence={[
                "Full Stack Developer",
                2000,
                "React Developer",
                2000,
                "Java Programmer",
                2000,
                "Spring Boot Enthusiast",
                2000,
              ]}
              speed={50}
              repeat={Infinity}
            />

          </div>

          <p className="text-gray-400 mt-6 leading-7 max-w-xl">
            Passionate about building professional web applications,
            REST APIs, and modern user experiences using React,
            Spring Boot, and Python.
          </p>

          {/* Buttons */}
          <div className="flex gap-5 mt-8">

            <a
              href={resume}
              download
              className="bg-cyan-400 text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
            >
              Download Resume
            </a>

            <a
              href="https://github.com/nmadhusri1234"
              target="_blank"
              rel="noreferrer"
              className="border border-cyan-400 text-cyan-400 px-6 py-3 rounded-xl hover:bg-cyan-400 hover:text-black transition"
            >
              GitHub
            </a>

          </div>
        </motion.div>

        {/* Right Side */}
        <motion.div
          className="flex justify-center"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >

          <img
            src={profile}
            alt="Madhu Sri"
            className="w-[350px] h-[350px] object-cover rounded-full border-4 border-cyan-400 shadow-[0_0_60px_rgba(34,211,238,0.6)] hover:scale-105 transition duration-500"
          />

        </motion.div>

      </div>
    </section>
  );
}

export default Hero;