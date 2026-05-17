import { useState } from "react";

function Skills() {

  const skillCategories = [
    {
      category: "Frontend",
      skills: [
        "ReactJS",
        "JavaScript",
        "HTML",
        "CSS",
        "Tailwind CSS",
      ],
      info:
        "Experienced in building responsive and interactive user interfaces using modern frontend technologies.",
    },

    {
      category: "Backend",
      skills: [
        "Spring Boot",
        "REST APIs",
        "Flask",
      ],
      info:
        "Developed scalable backend applications and REST APIs using Spring Boot and Flask.",
    },

    {
      category: "Programming Languages",
      skills: [
        "Java",
        "Python",
      ],
      info:
        "Strong programming foundation with problem-solving and object-oriented programming skills.",
    },

    {
      category: "Databases",
      skills: [
        "MySQL",
        "MongoDB",
      ],
      info:
        "Worked with relational and NoSQL databases for efficient data storage and management.",
    },

    {
      category: "Tools & Platforms",
      skills: [
        "Git",
        "GitHub",
        "VS Code",
      ],
      info:
        "Used modern development tools for version control, collaboration, and project development.",
    },
  ];

  const [selectedCategory, setSelectedCategory] = useState(
    skillCategories[0]
  );

  return (
    <section
      id="skills"
      className="bg-black text-white py-24 px-6"
    >

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <h2 className="text-4xl font-bold text-center mb-16">
          Technical <span className="text-cyan-400">Skills</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-10">

          {/* Left Side */}
          <div className="space-y-5">

            {skillCategories.map((item, index) => (

              <div
                key={index}
                onClick={() => setSelectedCategory(item)}
                className={`cursor-pointer rounded-2xl p-6 border transition duration-300 hover:scale-105
                  
                ${
                  selectedCategory.category === item.category
                    ? "bg-cyan-400 text-black border-cyan-400"
                    : "bg-gray-900 border-gray-800"
                }
                `}
              >

                <h3 className="text-2xl font-bold">
                  {item.category}
                </h3>

              </div>
            ))}

          </div>

          {/* Right Side */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-10 shadow-lg">

            <h3 className="text-3xl font-bold text-cyan-400 mb-6">
              {selectedCategory.category}
            </h3>

            <div className="flex flex-wrap gap-4 mb-8">

              {selectedCategory.skills.map((skill, index) => (

                <span
                  key={index}
                  className="bg-black border border-cyan-400 text-cyan-400 px-4 py-2 rounded-xl"
                >
                  {skill}
                </span>
              ))}

            </div>

            <p className="text-gray-400 leading-8 text-lg">
              {selectedCategory.info}
            </p>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Skills;