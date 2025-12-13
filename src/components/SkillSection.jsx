import React from "react";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Frontend",
      icon: "bi-layout-text-window",
      skills: [
        { name: "React.js", level: 85 },
        { name: "JavaScript", level: 75 },
        { name: "HTML/CSS", level: 80 },
        { name: "Bootstrap", level: 75 },
        { name: "Redux", level: 70 },
        { name: "Context API", level: 70 },
      ],
    },
    {
      title: "Backend",
      icon: "bi-server",
      skills: [
        { name: "Java", level: 80 },
        { name: "Spring Boot", level: 75 },
        { name: "Spring MVC", level: 70 },
        { name: "REST APIs", level: 75 },
        { name: "Hibernate", level: 65 },
        { name: "PHP", level: 60 },
      ],
    },
    {
      title: "Database",
      icon: "bi-database",
      skills: [
        { name: "MySQL", level: 75 },
        { name: "MongoDB", level: 65 },
        { name: "Oracle", level: 60 },
      ],
    },
    {
      title: "Tools & Others",
      icon: "bi-tools",
      skills: [
        { name: "Git & GitHub", level: 80 },
        { name: "Firebase", level: 70 },
        { name: "VideoSDK", level: 65 },
        { name: "Postman", level: 75 },
        { name: "VS Code", level: 85 },
      ],
    },
  ];

  const coreCompetencies = [
    "Form Validation",
    "Responsive Design",
    "UI/UX Design",
    "Component Reusability",
    "State Management",
    "API Integration",
    "CORS Resolution",
    "Technical Documentation",
  ];

  return (
    <section id="skills" className="skills-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title mb-3">Technical Skills</h2>
          <p className="section-subtitle">
            Proficient in modern web technologies with hands-on experience in
            full-stack development
          </p>
        </div>

        <div className="row g-4 mb-5">
          {skillCategories.map((category, index) => (
            <div key={index} className="col-lg-3 col-md-6">
              <div className="skill-card h-100">
                <div className="card-body">
                  <div className="d-flex align-items-center mb-4">
                    <i className={`bi ${category.icon} skill-icon me-2`}></i>
                    <h4 className="skill-title mb-0">{category.title}</h4>
                  </div>

                  {category.skills.map((skill, idx) => (
                    <div key={idx} className="mb-3">
                      <div className="d-flex justify-content-between mb-2">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-percentage">{skill.level}%</span>
                      </div>
                      <div className="progress skill-progress">
                        <div
                          className="progress-bar skill-progress-bar"
                          role="progressbar"
                          style={{ width: `${skill.level}%` }}
                          aria-valuenow={skill.level}
                          aria-valuemin="0"
                          aria-valuemax="100"
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="competencies-card">
              <div className="card-body p-4">
                <h4 className="text-center mb-4 competencies-title">
                  Core Competencies
                </h4>
                <div className="row g-3">
                  {coreCompetencies.map((comp, index) => (
                    <div key={index} className="col-md-3 col-sm-6 col-6">
                      <div className="competency-badge text-center">{comp}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .skills-section {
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
          max-width: 600px;
          margin: 0 auto;
        }
        .skill-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(168, 85, 247, 0.2);
          border-radius: 1.5rem;
          transition: all 0.3s ease;
        }
        .skill-card:hover {
          transform: translateY(-10px);
          background: rgba(255, 255, 255, 0.08);
          box-shadow: 0 8px 32px rgba(168, 85, 247, 0.3);
        }
        .skill-icon {
          font-size: 1.8rem;
          color: #a855f7;
        }
        .skill-title {
          color: #a855f7;
          font-size: 1.3rem;
          font-weight: 600;
        }
        .skill-name {
          color: #d1d5db;
          font-weight: 500;
          font-size: 0.95rem;
        }
        .skill-percentage {
          color: #a855f7;
          font-weight: 600;
          font-size: 0.9rem;
        }
        .skill-progress {
          height: 8px;
          background: rgba(71, 85, 105, 0.5);
          border-radius: 10px;
        }
        .skill-progress-bar {
          background: linear-gradient(135deg, #7c3aed, #ec4899);
          border-radius: 10px;
          transition: width 1s ease;
        }
        .competencies-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(168, 85, 247, 0.2);
          border-radius: 1.5rem;
        }
        .competencies-title {
          color: #a855f7;
          font-weight: 600;
        }
        .competency-badge {
          background: rgba(71, 85, 105, 0.5);
          color: #d1d5db;
          padding: 0.8rem;
          border-radius: 0.8rem;
          font-size: 0.85rem;
          transition: all 0.3s ease;
        }
        .competency-badge:hover {
          transform: translateY(-3px);
          background: rgba(124, 58, 237, 0.3);
        }
      `}</style>
    </section>
  );
};

export default SkillsSection;
