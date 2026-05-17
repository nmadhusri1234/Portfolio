import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
} from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="bg-black text-white py-24 px-6"
    >

      <div className="max-w-4xl mx-auto text-center">

        {/* Heading */}
        <h2 className="text-4xl font-bold mb-8">
          Contact <span className="text-cyan-400">Me</span>
        </h2>

        <p className="text-gray-400 text-lg mb-12">
          Feel free to connect with me for internships,
          projects, or collaboration opportunities.
        </p>

       <div className="flex flex-col md:flex-row justify-center gap-6">

  <a
    href="mailto:nissankararaomadhusri@gmail.com"
    className="bg-gray-900 border border-gray-800 px-6 py-4 rounded-2xl hover:border-cyan-400 transition flex items-center gap-3"
  >
    <FaEnvelope size={22} />
    Email
  </a>

  <a
    href="https://www.linkedin.com/in/madhu-sri-nissankararao"
    target="_blank"
    rel="noreferrer"
    className="bg-gray-900 border border-gray-800 px-6 py-4 rounded-2xl hover:border-cyan-400 transition flex items-center gap-3"
  >
    <FaLinkedin size={22} />
    LinkedIn
  </a>

  <a
    href="https://github.com/nmadhusri1234"
    target="_blank"
    rel="noreferrer"
    className="bg-gray-900 border border-gray-800 px-6 py-4 rounded-2xl hover:border-cyan-400 transition flex items-center gap-3"
  >
    <FaGithub size={22} />
    GitHub
  </a>

</div>

      </div>

    </section>
  );
}

export default Contact;