import React from "react";

const HeroSection = () => {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="row align-items-center min-vh-100">
          <div className="col-lg-6 mb-4 mb-lg-0">
            <div className="hero-content">
              <p className="text-purple mb-3">Hello, I'm</p>
              <h1 className="hero-title gradient-text mb-3">Ajay Redasni</h1>
              <h2 className="hero-subtitle mb-4">Full Stack Java Developer</h2>
              <p className="hero-description mb-4">
                MCA student and React Developer Intern with expertise in
                building responsive web applications, dashboards, and dynamic
                form systems. Passionate about creating innovative digital
                solutions using modern technologies.
              </p>

              <div className="social-links mb-4">
                <a
                  href="https://github.com/Ajayredasni"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                >
                  <i className="bi bi-github"></i>
                </a>
                <a
                  href="https://www.linkedin.com/in/ajay-redasni-0a8303248"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                >
                  <i className="bi bi-linkedin"></i>
                </a>
                <a
                  href="https://www.instagram.com/ajay_redasni/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                >
                  <i className="bi bi-instagram"></i>
                </a>
                <a
                  href="https://www.facebook.com/ajayg.redasnijain"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-icon"
                >
                  <i className="bi bi-facebook"></i>
                </a>
              </div>

              <a
                href="/Ajay_Redasni.pdf"
                download="Ajay_Redasni_Resume.pdf"
                className="btn btn-gradient text-decoration-none"
              >
                <i className="bi bi-download me-2"></i>
                Download Resume
              </a>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="hero-image-wrapper">
              <div className="hero-circle-outer"></div>
              <div className="hero-circle-inner">
                <i className="bi bi-code-slash hero-icon"></i>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .hero-section {
          padding-top: 80px;
          background: linear-gradient(
            135deg,
            #0f172a 0%,
            #581c87 50%,
            #0f172a 100%
          );
          color: #fff;
        }
        .text-purple {
          color: #a855f7;
          font-size: 1.1rem;
          font-weight: 500;
        }
        .hero-title {
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 700;
          animation: pulse 2s infinite;
        }
        .gradient-text {
          background: linear-gradient(135deg, #a855f7, #ec4899, #a855f7);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          background-size: 200% auto;
          animation: gradient 3s linear infinite;
        }
        @keyframes gradient {
          0% {
            background-position: 0% center;
          }
          100% {
            background-position: 200% center;
          }
        }
        .hero-subtitle {
          font-size: clamp(1.5rem, 3vw, 2rem);
          color: #d1d5db;
          font-weight: 600;
        }
        .hero-description {
          color: #9ca3af;
          font-size: 1.1rem;
          line-height: 1.7;
        }
        .social-links {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }
        .social-icon {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.1);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 1.5rem;
          transition: all 0.3s ease;
          text-decoration: none;
        }
        .social-icon:hover {
          transform: translateY(-5px) scale(1.1);
          background: linear-gradient(135deg, #a855f7, #ec4899);
          color: #fff;
        }
        .btn-gradient {
          background: linear-gradient(135deg, #7c3aed, #ec4899);
          border: none;
          color: #fff;
          padding: 12px 30px;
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
        .hero-image-wrapper {
          display: flex;
          justify-content: center;
          align-items: center;
          position: relative;
        }
        .hero-circle-outer {
          width: 320px;
          height: 320px;
          border-radius: 50%;
          background: linear-gradient(135deg, #a855f7, #ec4899);
          animation: pulse 3s ease-in-out infinite;
        }
        .hero-circle-inner {
          position: absolute;
          width: 280px;
          height: 280px;
          border-radius: 50%;
          background: #0f172a;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .hero-icon {
          font-size: 8rem;
          color: #a855f7;
          animation: pulse 2s ease-in-out infinite;
        }
        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.05);
          }
        }
        @media (max-width: 991px) {
          .hero-circle-outer {
            width: 250px;
            height: 250px;
          }
          .hero-circle-inner {
            width: 210px;
            height: 210px;
          }
          .hero-icon {
            font-size: 6rem;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;
