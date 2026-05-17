import { useEffect, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {

    const handleScroll = () => {

      const sections = [
        "home",
        "about",
        "skills",
        "projects",
        "contact",
      ];

      sections.forEach((section) => {

        const element = document.getElementById(section);

        if (element) {

          const top = element.offsetTop - 150;
          const height = element.offsetHeight;

          if (
            window.scrollY >= top &&
            window.scrollY < top + height
          ) {
            setActiveSection(section);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);

  }, []);

  return (
    <nav className="w-full fixed top-0 left-0 bg-black/70 backdrop-blur-md border-b border-gray-800 z-50">

      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-cyan-400">
          Madhu Sri
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-lg">

          <li>
            <a
              href="#home"
              className={`transition ${
                activeSection === "home"
                  ? "text-cyan-400"
                  : "text-white hover:text-cyan-400"
              }`}
            >
              Home
            </a>
          </li>

          <li>
            <a
              href="#about"
              className={`transition ${
                activeSection === "about"
                  ? "text-cyan-400"
                  : "text-white hover:text-cyan-400"
              }`}
            >
              About
            </a>
          </li>

          <li>
            <a
              href="#skills"
              className={`transition ${
                activeSection === "skills"
                  ? "text-cyan-400"
                  : "text-white hover:text-cyan-400"
              }`}
            >
              Skills
            </a>
          </li>

          <li>
            <a
              href="#projects"
              className={`transition ${
                activeSection === "projects"
                  ? "text-cyan-400"
                  : "text-white hover:text-cyan-400"
              }`}
            >
              Projects
            </a>
          </li>

          <li>
            <a
              href="#contact"
              className={`transition ${
                activeSection === "contact"
                  ? "text-cyan-400"
                  : "text-white hover:text-cyan-400"
              }`}
            >
              Contact
            </a>
          </li>

        </ul>

        {/* Mobile Menu Icon */}
        <div
          className="md:hidden text-2xl cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {
            menuOpen ? <FaTimes /> : <FaBars />
          }
        </div>

      </div>

      {/* Mobile Menu */}
      {
        menuOpen && (
          <div className="md:hidden bg-black border-t border-gray-800 px-6 py-4 space-y-4 text-lg">

            <a href="#home" className="block hover:text-cyan-400">
              Home
            </a>

            <a href="#about" className="block hover:text-cyan-400">
              About
            </a>

            <a href="#skills" className="block hover:text-cyan-400">
              Skills
            </a>

            <a href="#projects" className="block hover:text-cyan-400">
              Projects
            </a>

            <a href="#contact" className="block hover:text-cyan-400">
              Contact
            </a>

          </div>
        )
      }

    </nav>
  );
}

export default Navbar;