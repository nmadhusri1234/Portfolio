function Projects() {

  const projects = [
    {
      title: "JobSphere",
      description:
        "Job portal web application with authentication, job search, and live job listings using Adzuna API.",
      tech: "ReactJS, Flask, API",
      github: "https://github.com/yourusername/jobsphere",
      live: "https://jobsphere.vercel.app",
    },

    {
      title: "QuickServe",
      description:
        "Service provider management application using Spring Boot and MySQL.",
      tech: "Spring Boot, MySQL",
      github: "https://github.com/yourusername/quickserve",
      live: "https://quickserve.vercel.app",
    },
  ];

  return (
    <section
      id="projects"
      className="bg-black text-white py-24 px-6"
    >

      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-16">
          My <span className="text-cyan-400">Projects</span>
        </h2>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 gap-10">

          {projects.map((project, index) => (

            <div
              key={index}
              className="bg-gray-900 border border-gray-800 rounded-2xl p-8 hover:border-cyan-400 hover:-translate-y-2 transition duration-300 shadow-lg"
            >

              <h3 className="text-3xl font-bold text-cyan-400 mb-4">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-7 mb-4">
                {project.description}
              </p>

              <p className="mb-6">
                <span className="text-white font-semibold">
                  Tech Stack:
                </span>{" "}
                <span className="text-cyan-400">
                  {project.tech}
                </span>
              </p>

              {/* Buttons */}
              <div className="flex gap-4">

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-cyan-400 text-black px-5 py-2 rounded-xl font-semibold hover:scale-105 transition"
                >
                  GitHub
                </a>

                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-cyan-400 text-cyan-400 px-5 py-2 rounded-xl hover:bg-cyan-400 hover:text-black transition"
                >
                  Live Demo
                </a>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;