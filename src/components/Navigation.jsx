import React, { useState } from "react";

const Navigation = ({ activeSection, setActiveSection, isScrolled }) => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: "smooth" });
    setActiveSection(id);
    setIsOpen(false);
  };

  const navItems = [
    "home",
    "about",
    "skills",
    "experience",
    "projects",
    "contact",
  ];

  return (
    <nav
      className={`navbar navbar-expand-lg fixed-top ${
        isScrolled ? "navbar-scrolled" : "navbar-transparent"
      }`}
    >
      <div className="container">
        <a
          className="navbar-brand gradient-text"
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection("home");
          }}
        >
          Ajay Redasni
        </a>
        <button
          className="navbar-toggler"
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          aria-controls="navbarNav"
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div
          className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
          id="navbarNav"
        >
          <ul className="navbar-nav ms-auto">
            {navItems.map((section) => (
              <li className="nav-item" key={section}>
                <a
                  className={`nav-link ${
                    activeSection === section ? "active" : ""
                  }`}
                  href={`#${section}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(section);
                  }}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style jsx>{`
        .navbar {
          padding: 1rem 0;
          transition: all 0.3s ease;
        }
        .navbar-transparent {
          background: transparent;
        }
        .navbar-scrolled {
          background: rgba(15, 23, 42, 0.95);
          backdrop-filter: blur(10px);
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .navbar-brand {
          font-size: 1.5rem;
          font-weight: 700;
        }
        .gradient-text {
          background: linear-gradient(135deg, #a855f7, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .nav-link {
          color: #fff !important;
          margin: 0 0.5rem;
          padding: 0.5rem 1rem !important;
          border-radius: 2rem;
          transition: all 0.3s ease;
          text-transform: capitalize;
        }
        .nav-link:hover,
        .nav-link.active {
          color: #a855f7 !important;
          background: rgba(168, 85, 247, 0.1);
        }
        .navbar-toggler {
          border: none;
          color: #fff;
        }
        .navbar-toggler:focus {
          box-shadow: none;
        }
        .navbar-toggler-icon {
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 30 30'%3e%3cpath stroke='rgba(255, 255, 255, 1)' stroke-linecap='round' stroke-miterlimit='10' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3e%3c/svg%3e");
        }
      `}</style>
    </nav>
  );
};

export default Navigation;
