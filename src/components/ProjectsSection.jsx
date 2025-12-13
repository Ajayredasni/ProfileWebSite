import React from "react";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Music Web Application",
      description:
        "Developed a full-stack music platform with admin and user roles. Innovative application allowing administrators to register and upload songs, while customers can easily register, purchase, and access a diverse library of music.",
      tech: [
        "Java",
        "Spring Boot",
        "Spring MVC",
        "Thymeleaf",
        "MySQL",
        "HTML",
        "CSS",
        "JavaScript",
      ],
      github: "https://github.com/Ajayredasni/Web-Music-Application",
      features: [
        "REST APIs",
        "Authentication",
        "Database Integration",
        "User Management",
      ],
    },
    {
      title: "Event Management (Make-Moment)",
      description:
        "Built a comprehensive web-based platform for event planning and client management. Acts as a mediator between customers and businesses where businesses can showcase their services.",
      tech: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/Ajayredasni/Make-Moment.git",
      features: [
        "Dynamic Forms",
        "Backend Integration",
        "Responsive UI",
        "Client Management",
      ],
    },
    {
      title: "Form Builder Application",
      description:
        "Contributed extensively to a dynamic Form Builder project with comprehensive features including dynamic form creation, regex-based validations, and Excel/PDF export capabilities.",
      tech: ["React.js", "Redux", "Redux Toolkit", "Bootstrap", "Firebase"],
      features: [
        "Redux State Management",
        "File Export",
        "Form Validation",
        "Firebase Integration",
      ],
    },
    {
      title: "OmniFood",
      description:
        "A healthy food website developed solely with HTML and CSS, showcasing expertise in creating responsive web designs that seamlessly adapt to different screen sizes.",
      tech: ["HTML", "CSS", "JavaScript"],
      live: "https://ajayredasni.github.io/OmniFood-/",
      features: ["Responsive Design", "Modern UI", "Cross-browser Compatible"],
    },
    {
      title: "College Website (CMCS Alumni)",
      description:
        "Designed and developed a complete website for graduation college. Displays comprehensive information about college, faculty, events, news, and reviews with modern design.",
      tech: ["HTML", "CSS", "JavaScript"],
      live: "https://ajayredasni.github.io/CMCS_Alumni.github.io/",
      features: [
        "Responsive Layout",
        "Event Management",
        "Faculty Profiles",
        "News Section",
      ],
    },
    {
      title: "Profile Website",
      description:
        "A virtual hub showcasing skills, experiences, and projects. Personal portfolio website with modern design, interactive elements, and comprehensive professional information.",
      tech: ["HTML", "CSS", "JavaScript"],
      live: "https://ajayredasni.github.io/Profile-Web-Site/",
      features: [
        "Interactive Design",
        "Project Showcase",
        "Contact Form",
        "Animations",
      ],
    },
  ];

  return (
    <section id="projects" className="projects-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title mb-3">Featured Projects</h2>
          <p className="section-subtitle">
            A collection of my recent work showcasing full-stack development and
            modern web technologies
          </p>
        </div>

        <div className="row g-4 mb-5">
          {projects.map((project, idx) => (
            <div key={idx} className="col-lg-4 col-md-6">
              <div className="card project-card h-100">
                <div className="card-body d-flex flex-column">
                  <div className="project-gradient-bar mb-3"></div>

                  <h4 className="project-title mb-3">{project.title}</h4>

                  <p className="project-description mb-3">
                    {project.description}
                  </p>

                  {project.features && (
                    <div className="mb-3">
                      <div className="d-flex flex-wrap gap-2">
                        {project.features.map((feature, i) => (
                          <span key={i} className="badge feature-badge">
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="mb-3">
                    <div className="d-flex flex-wrap gap-2">
                      {project.tech.map((tech, i) => (
                        <span key={i} className="badge tech-badge">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-auto pt-3 border-top">
                    <div className="d-flex gap-3">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <i className="bi bi-github me-1"></i>
                          View Code
                        </a>
                      )}
                      {project.live && (
                        <a
                          href={project.live}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link project-link-live"
                        >
                          <i className="bi bi-box-arrow-up-right me-1"></i>
                          Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <a
            href="https://github.com/Ajayredasni"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-gradient btn-lg"
          >
            <i className="bi bi-code-slash me-2"></i>
            View More on GitHub
          </a>
        </div>
      </div>

      <style jsx>{`
        .projects-section {
          background: rgba(15, 23, 42, 0.5);
          color: #fff;
          min-height: 100vh;
        }
        .section-title {
          font-size: clamp(2rem, 4vw, 3rem);
          font-weight: 700;
          background: linear-gradient(135deg, #a855f7, #ec4899);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .section-subtitle {
          color: #9ca3af;
          max-width: 700px;
          margin: 0 auto;
        }
        .project-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(168, 85, 247, 0.2);
          border-radius: 1.5rem;
          transition: all 0.3s ease;
        }
        .project-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 12px 40px rgba(168, 85, 247, 0.3);
          background: rgba(255, 255, 255, 0.08);
        }
        .project-gradient-bar {
          height: 4px;
          width: 80px;
          background: linear-gradient(135deg, #a855f7, #ec4899);
          border-radius: 10px;
          transition: width 0.5s ease;
        }
        .project-card:hover .project-gradient-bar {
          width: 100%;
        }
        .project-title {
          color: #a855f7;
          font-size: 1.4rem;
          font-weight: 700;
          transition: color 0.3s ease;
        }
        .project-card:hover .project-title {
          color: #ec4899;
        }
        .project-description {
          color: #9ca3af;
          font-size: 0.95rem;
          line-height: 1.6;
        }
        .feature-badge {
          background: rgba(71, 85, 105, 0.5);
          color: #9ca3af;
          padding: 0.3rem 0.6rem;
          border-radius: 0.4rem;
          font-size: 0.75rem;
          font-weight: 500;
        }
        .tech-badge {
          background: rgba(71, 85, 105, 0.7);
          color: #c084fc;
          padding: 0.4rem 0.8rem;
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 500;
          transition: all 0.3s ease;
        }
        .tech-badge:hover {
          background: rgba(124, 58, 237, 0.3);
        }
        .border-top {
          border-color: rgba(168, 85, 247, 0.2) !important;
        }
        .project-link {
          color: #a855f7;
          text-decoration: none;
          font-weight: 500;
          font-size: 0.95rem;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
        }
        .project-link:hover {
          color: #c084fc;
          transform: translateX(3px);
        }
        .project-link-live {
          color: #ec4899;
        }
        .project-link-live:hover {
          color: #f472b6;
        }
        .btn-gradient {
          background: linear-gradient(135deg, #7c3aed, #ec4899);
          border: none;
          color: #fff;
          padding: 12px 35px;
          border-radius: 50px;
          font-weight: 600;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(168, 85, 247, 0.3);
        }
        .btn-gradient:hover {
          transform: scale(1.05);
          box-shadow: 0 6px 20px rgba(168, 85, 247, 0.5);
          color: #fff;
        }
      `}</style>
    </section>
  );
};

export default ProjectsSection;
