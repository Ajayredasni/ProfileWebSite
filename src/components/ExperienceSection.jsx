import React from "react";

const ExperienceSection = () => {
  const experience = {
    company: "Logic Loom IT Solutions",
    role: "React Developer Intern",
    period: "Jul 2025 – Present",
    location: "Pune (Remote)",
    type: "Internship",
    highlights: [
      {
        category: "Authentication & UI",
        description:
          "Developed Login, Signup, and Forgot Password modules with form validation and improved UI/UX",
      },
      {
        category: "User Management",
        description:
          "Built user dashboards with Edit/Delete functionality and implemented routing using React Router",
      },
      {
        category: "Dashboard Development",
        description:
          "Designed responsive dashboards including Operator and Inventory Dashboards with KPI cards, charts, tables, and daily/weekly/monthly filters using React and Bootstrap",
      },
      {
        category: "Form Builder Project",
        description:
          "Contributed extensively to a Form Builder project: dynamic form creation, Create/Edit functionality, regex-based validations, option-based fields (radio, checkbox, select), Dropzone UI, and Main/Sub Form linking",
      },
      {
        category: "State Management",
        description:
          "Migrated dynamic lists to Redux for scalable state management and implemented dropdown-based field suggestions",
      },
      {
        category: "Export Features",
        description:
          "Added Excel and PDF export features and implemented multi-module file preview functionality",
      },
      {
        category: "Integration & Debugging",
        description:
          "Integrated Firebase Push Notifications and resolved CORS-related issues through research and documentation",
      },
      {
        category: "Video Integration",
        description:
          "Implemented VideoSDK custom and prebuilt video calling features and created technical documentation",
      },
    ],
    technologies: [
      "React.js",
      "Redux",
      "Redux Toolkit",
      "React Router",
      "Bootstrap",
      "Firebase",
      "VideoSDK",
      "JavaScript",
      "HTML/CSS",
    ],
  };

  return (
    <section id="experience" className="experience-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title mb-3">Work Experience</h2>
          <p className="section-subtitle">
            Professional journey and key contributions
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="experience-card">
              <div className="card-body p-4 p-md-5">
                <div className="row mb-4 pb-4 border-bottom">
                  <div className="col-md-8 mb-3 mb-md-0">
                    <div className="d-flex align-items-center mb-2">
                      <i className="bi bi-briefcase experience-icon me-2"></i>
                      <h3 className="role-title mb-0">{experience.role}</h3>
                    </div>
                    <h4 className="company-name mb-2">{experience.company}</h4>
                    <span className="badge type-badge">{experience.type}</span>
                  </div>
                  <div className="col-md-4 text-md-end">
                    <div className="d-flex align-items-center justify-content-md-end mb-2">
                      <i className="bi bi-calendar3 me-2 detail-icon"></i>
                      <span className="period-text">{experience.period}</span>
                    </div>
                    <div className="d-flex align-items-center justify-content-md-end">
                      <i className="bi bi-geo-alt me-2 detail-icon"></i>
                      <span className="location-text">
                        {experience.location}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h5 className="highlights-title mb-3">
                    Key Contributions & Achievements
                  </h5>
                  <div className="row g-3">
                    {experience.highlights.map((highlight, idx) => (
                      <div key={idx} className="col-12">
                        <div className="highlight-item">
                          <i className="bi bi-chevron-right highlight-arrow"></i>
                          <div className="flex-grow-1">
                            <span className="highlight-category">
                              {highlight.category}
                            </span>
                            <p className="highlight-description mb-0">
                              {highlight.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="border-top pt-4">
                  <h5 className="tech-title mb-3">Technologies Used</h5>
                  <div className="d-flex flex-wrap gap-2">
                    {experience.technologies.map((tech, index) => (
                      <span key={index} className="badge tech-badge">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .experience-section {
          background: linear-gradient(
            135deg,
            #0f172a 0%,
            #581c87 50%,
            #0f172a 100%
          );
          color: #fff;
          min-height: 100vh;
          display: flex;
          align-items: center;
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
          max-width: 600px;
          margin: 0 auto;
        }
        .experience-card {
          background: linear-gradient(
            135deg,
            rgba(124, 58, 237, 0.2),
            rgba(236, 72, 153, 0.2)
          );
          backdrop-filter: blur(10px);
          border: 1px solid rgba(168, 85, 247, 0.3);
          border-radius: 1.5rem;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }
        .experience-icon {
          font-size: 1.8rem;
          color: #a855f7;
        }
        .role-title {
          color: #a855f7;
          font-size: 1.8rem;
          font-weight: 700;
        }
        .company-name {
          color: #d1d5db;
          font-size: 1.3rem;
          font-weight: 600;
        }
        .type-badge {
          background: rgba(168, 85, 247, 0.2);
          color: #c084fc;
          padding: 0.4rem 1rem;
          border-radius: 50px;
          font-size: 0.85rem;
          font-weight: 500;
        }
        .detail-icon {
          color: #ec4899;
          font-size: 1.1rem;
        }
        .period-text {
          color: #ec4899;
          font-weight: 600;
        }
        .location-text {
          color: #9ca3af;
        }
        .border-bottom,
        .border-top {
          border-color: rgba(168, 85, 247, 0.3) !important;
        }
        .highlights-title {
          color: #c084fc;
          font-size: 1.2rem;
          font-weight: 600;
        }
        .highlight-item {
          background: rgba(15, 23, 42, 0.3);
          padding: 1rem;
          border-radius: 0.8rem;
          display: flex;
          gap: 0.8rem;
          transition: all 0.3s ease;
        }
        .highlight-item:hover {
          background: rgba(15, 23, 42, 0.5);
          transform: translateX(5px);
        }
        .highlight-arrow {
          color: #a855f7;
          font-size: 1.2rem;
          flex-shrink: 0;
          margin-top: 0.3rem;
        }
        .highlight-category {
          color: #ec4899;
          font-weight: 600;
          font-size: 0.9rem;
          display: block;
          margin-bottom: 0.3rem;
        }
        .highlight-description {
          color: #d1d5db;
          font-size: 0.95rem;
          line-height: 1.6;
        }
        .tech-title {
          color: #c084fc;
          font-size: 1.2rem;
          font-weight: 600;
        }
        .tech-badge {
          background: rgba(71, 85, 105, 0.5);
          color: #c084fc;
          padding: 0.5rem 1rem;
          border-radius: 50px;
          font-size: 0.9rem;
          font-weight: 500;
          transition: all 0.3s ease;
        }
        .tech-badge:hover {
          background: rgba(124, 58, 237, 0.3);
          transform: scale(1.05);
        }
      `}</style>
    </section>
  );
};

export default ExperienceSection;
