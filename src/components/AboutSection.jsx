import React from "react";

const AboutSection = () => {
  return (
    <section id="about" className="about-section py-5">
      <div className="container">
        <h2 className="section-title text-center mb-5">About Me</h2>

        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="card about-card">
              <div className="card-body p-4 p-md-5">
                <p className="about-text mb-4">
                  BCA graduate with <span className="highlight">8.1 CGPA</span>{" "}
                  and currently pursuing <span className="highlight">MCA</span>.
                  Working as a React Developer Intern at{" "}
                  <span className="highlight">Logic Loom IT Solutions</span>,
                  where I develop responsive web applications, dashboards, and
                  dynamic form systems.
                </p>

                <p className="about-text mb-4">
                  Skilled in{" "}
                  <span className="highlight">Java Full Stack development</span>{" "}
                  with expertise in Java, Spring Boot, Spring MVC, Hibernate,
                  MySQL, React.js, Redux, and modern frontend technologies.
                  Experienced in authentication flows, KPI dashboards, Form
                  Builder applications, and integrations such as Firebase
                  notifications and VideoSDK.
                </p>

                <p className="about-text mb-4">
                  Passionate about leveraging technology to enhance user
                  experiences and create innovative digital solutions. Quick
                  learner with strong problem-solving skills, seeking an
                  entry-level
                  <span className="highlight">
                    {" "}
                    Full Stack/Frontend Developer
                  </span>{" "}
                  role.
                </p>

                <div className="row g-4 mt-4 mb-4">
                  <div className="col-md-4 col-6">
                    <div className="stat-card text-center">
                      <h3 className="stat-value">8.1</h3>
                      <p className="stat-label">BCA CGPA</p>
                    </div>
                  </div>
                  <div className="col-md-4 col-6">
                    <div className="stat-card text-center">
                      <h3 className="stat-value stat-value-pink">3+</h3>
                      <p className="stat-label">Certifications</p>
                    </div>
                  </div>
                  <div className="col-md-4 col-12">
                    <div className="stat-card text-center">
                      <h3 className="stat-value">5+</h3>
                      <p className="stat-label">Major Projects</p>
                    </div>
                  </div>
                </div>

                <div className="border-top pt-4 mt-4">
                  <h4 className="section-subtitle mb-3">Certifications</h4>
                  <ul className="cert-list">
                    <li>
                      <span className="cert-dot"></span>Java Full Stack
                      Development
                    </li>
                    <li>
                      <span className="cert-dot"></span>Responsive Web Design
                    </li>
                    <li>
                      <span className="cert-dot"></span>Programming in Java -
                      NPTEL
                    </li>
                  </ul>
                </div>

                <div className="border-top pt-4 mt-4">
                  <h4 className="section-subtitle mb-3">Education</h4>
                  <div className="mb-3">
                    <p className="edu-title mb-1">
                      Master of Computer Applications (MCA)
                    </p>
                    <p className="edu-detail">Pursuing</p>
                  </div>
                  <div>
                    <p className="edu-title mb-1">
                      Bachelor of Computer Applications (BCA)
                    </p>
                    <p className="edu-detail">CGPA: 8.1</p>
                  </div>
                </div>

                <div className="border-top pt-4 mt-4">
                  <h4 className="section-subtitle mb-3">Languages</h4>
                  <div className="d-flex flex-wrap gap-2">
                    <span className="badge lang-badge">English</span>
                    <span className="badge lang-badge">Hindi</span>
                    <span className="badge lang-badge">Marathi</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .about-section {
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
        .about-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(168, 85, 247, 0.2);
          border-radius: 1.5rem;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }
        .about-text {
          color: #d1d5db;
          font-size: 1.1rem;
          line-height: 1.7;
        }
        .highlight {
          color: #a855f7;
          font-weight: 600;
        }
        .stat-card {
          background: rgba(71, 85, 105, 0.3);
          padding: 1.5rem;
          border-radius: 1rem;
          transition: all 0.3s ease;
        }
        .stat-card:hover {
          transform: translateY(-5px);
          background: rgba(71, 85, 105, 0.5);
        }
        .stat-value {
          font-size: 2rem;
          font-weight: 700;
          color: #a855f7;
          margin-bottom: 0.5rem;
        }
        .stat-value-pink {
          color: #ec4899;
        }
        .stat-label {
          color: #9ca3af;
          margin: 0;
          font-size: 0.9rem;
        }
        .section-subtitle {
          color: #a855f7;
          font-size: 1.3rem;
          font-weight: 600;
        }
        .cert-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .cert-list li {
          color: #d1d5db;
          margin-bottom: 0.8rem;
          display: flex;
          align-items: center;
          gap: 0.8rem;
        }
        .cert-dot {
          width: 8px;
          height: 8px;
          background: #ec4899;
          border-radius: 50%;
          display: inline-block;
        }
        .edu-title {
          color: #d1d5db;
          font-weight: 600;
          margin: 0;
        }
        .edu-detail {
          color: #9ca3af;
          font-size: 0.9rem;
          margin: 0;
        }
        .lang-badge {
          background: rgba(71, 85, 105, 0.5);
          color: #d1d5db;
          padding: 0.5rem 1rem;
          border-radius: 50px;
          font-size: 0.9rem;
          font-weight: 500;
        }
        .border-top {
          border-color: rgba(168, 85, 247, 0.2) !important;
        }
      `}</style>
    </section>
  );
};

export default AboutSection;
