function About() {
  return (
    <section
      id="about"
      className="bg-black text-white py-24 px-6"
    >
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-16">
          About <span className="text-cyan-400">Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-14 items-center">

          {/* Left Side */}
          <div>

            <h3 className="text-3xl font-semibold mb-6 text-cyan-400">
              Who Am I?
            </h3>

            <p className="text-gray-400 leading-8 text-lg">
              I am a passionate Full Stack Developer and Computer Science
              student who enjoys building modern, responsive, and user-friendly
              web applications using ReactJS, Spring Boot, and Python.
            </p>

            <p className="text-gray-400 leading-8 text-lg mt-6">
              I love solving real-world problems through technology and
              continuously improving my skills in frontend and backend
              development.
            </p>

            {/* Extra Info Cards */}
            <div className="grid grid-cols-2 gap-5 mt-10">

              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-cyan-400 transition duration-300">

                <h4 className="text-cyan-400 text-2xl font-bold">
                  70+
                </h4>

                <p className="text-gray-400 mt-2">
                  Coding Problems Solved
                </p>

              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-cyan-400 transition duration-300">

                <h4 className="text-cyan-400 text-2xl font-bold">
                  5+
                </h4>

                <p className="text-gray-400 mt-2">
                  Technologies Learned
                </p>

              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-cyan-400 transition duration-300">

                <h4 className="text-cyan-400 text-2xl font-bold">
                  3+
                </h4>

                <p className="text-gray-400 mt-2">
                  Real-Time Projects
                </p>

              </div>

              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-cyan-400 transition duration-300">

                <h4 className="text-cyan-400 text-2xl font-bold">
                  100%
                </h4>

                <p className="text-gray-400 mt-2">
                  Passion for Learning
                </p>

              </div>

            </div>

          </div>

          {/* Right Side */}
          <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800 shadow-lg hover:border-cyan-400 transition duration-300">

            <h3 className="text-2xl font-semibold mb-8 text-cyan-400">
              Education
            </h3>

            <div className="space-y-8">

              {/* BTech */}
              <div>

                <h4 className="text-xl font-semibold">
                  B.Tech in Computer Science and Engineering
                </h4>

                <p className="text-gray-400">
                  Shri Vishnu Engineering College for Women
                </p>

                <p className="text-cyan-400">
                  2023 - 2026 | 82%
                </p>

              </div>

              {/* Diploma */}
              <div>

                <h4 className="text-xl font-semibold">
                  Diploma in Computer Science and Engineering
                </h4>

                <p className="text-gray-400">
                  KES Polytechnic
                </p>

                <p className="text-cyan-400">
                  2020 - 2023 | 91%
                </p>

              </div>

              {/* SSC */}
              <div>

                <h4 className="text-xl font-semibold">
                  SSC
                </h4>

                <p className="text-gray-400">
                  SDIMG High School
                </p>

                <p className="text-cyan-400">
                  2019 - 2020 | 98%
                </p>

              </div>

            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

export default About;