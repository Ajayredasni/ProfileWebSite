import React from "react";

const ContactSection = () => {
  return (
    <section id="contact" className="contact-section py-5">
      <div className="container">
        <div className="text-center mb-5">
          <h2 className="section-title mb-3">Get In Touch</h2>
          <p className="section-subtitle">
            I'm currently looking for new opportunities. Whether you have a
            question or just want to say hi, I'll try my best to get back to
            you!
          </p>
        </div>

        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card contact-card">
              <div className="card-body p-4 p-md-5">
                <div className="row g-4 mb-4">
                  <div className="col-md-6">
                    <a
                      href="mailto:ajayredasni188@gmail.com"
                      className="contact-item"
                    >
                      <div className="contact-icon-wrapper bg-purple">
                        <i className="bi bi-envelope-fill"></i>
                      </div>
                      <div className="flex-grow-1">
                        <p className="contact-label">Email</p>
                        <p className="contact-value">
                          ajayredasni188@gmail.com
                        </p>
                      </div>
                    </a>
                  </div>

                  <div className="col-md-6">
                    <a href="tel:7350234773" className="contact-item">
                      <div className="contact-icon-wrapper bg-pink">
                        <i className="bi bi-telephone-fill"></i>
                      </div>
                      <div className="flex-grow-1">
                        <p className="contact-label">Phone</p>
                        <p className="contact-value">+91 7350234773</p>
                      </div>
                    </a>
                  </div>
                </div>

                <div className="mb-4">
                  <div className="contact-item">
                    <div className="contact-icon-wrapper bg-gradient">
                      <i className="bi bi-geo-alt-fill"></i>
                    </div>
                    <div className="flex-grow-1">
                      <p className="contact-label">Location</p>
                      <p className="contact-value">Pune, Maharashtra, India</p>
                    </div>
                  </div>
                </div>

                <hr className="divider my-4" />

                <div className="text-center">
                  <h5 className="connect-title mb-4">
                    <i className="bi bi-send me-2"></i>
                    Connect with Me
                  </h5>
                  <div className="d-flex justify-content-center gap-3 mb-4 flex-wrap">
                    <a
                      href="https://github.com/Ajayredasni"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                    >
                      <i className="bi bi-github"></i>
                    </a>
                    <a
                      href="linkedin.com/in/ajay-gautamchand-redasni-0a8303248"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                    >
                      <i className="bi bi-linkedin"></i>
                    </a>
                    <a
                      href="https://www.instagram.com/ajay_redasni/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                    >
                      <i className="bi bi-instagram"></i>
                    </a>
                    <a
                      href="https://www.facebook.com/ajayg.redasnijain"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-link"
                    >
                      <i className="bi bi-facebook"></i>
                    </a>
                  </div>
                  <p className="follow-text">
                    Follow me on social media for updates and tech insights
                  </p>
                </div>

                <hr className="divider my-4" />

                <div className="cta-box text-center">
                  <p className="cta-text mb-3">
                    Looking for a passionate developer to join your team?
                  </p>
                  <a
                    href="mailto:ajayredasni188@gmail.com"
                    className="btn btn-gradient"
                  >
                    <i className="bi bi-envelope-fill me-2"></i>
                    Send Me an Email
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-section {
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
          font-size: 1.1rem;
        }
        .contact-card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(168, 85, 247, 0.2);
          border-radius: 1.5rem;
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
        }
        .contact-item {
          display: flex;
          align-items: center;
          gap: 1rem;
          background: rgba(71, 85, 105, 0.3);
          padding: 1.2rem;
          border-radius: 1rem;
          transition: all 0.3s ease;
          text-decoration: none;
        }
        .contact-item:hover {
          background: rgba(71, 85, 105, 0.5);
          transform: translateY(-3px);
        }
        .contact-icon-wrapper {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          color: #fff;
          flex-shrink: 0;
          transition: transform 0.3s ease;
        }
        .contact-item:hover .contact-icon-wrapper {
          transform: scale(1.1);
        }
        .bg-purple {
          background: #7c3aed;
        }
        .bg-pink {
          background: #ec4899;
        }
        .bg-gradient {
          background: linear-gradient(135deg, #7c3aed, #ec4899);
        }
        .contact-label {
          color: #9ca3af;
          font-size: 0.85rem;
          margin-bottom: 0.2rem;
        }
        .contact-value {
          color: #fff;
          font-weight: 600;
          font-size: 1rem;
          margin: 0;
          word-break: break-all;
        }
        .divider {
          border-color: rgba(168, 85, 247, 0.3) !important;
          opacity: 1;
        }
        .connect-title {
          color: #a855f7;
          font-weight: 600;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
        }
        .social-link {
          width: 55px;
          height: 55px;
          border-radius: 50%;
          background: rgba(15, 23, 42, 0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #fff;
          font-size: 1.5rem;
          transition: all 0.3s ease;
          text-decoration: none;
        }
        .social-link:hover {
          transform: translateY(-5px) rotate(5deg) scale(1.1);
          background: linear-gradient(135deg, #7c3aed, #ec4899);
          color: #fff;
        }
        .follow-text {
          color: #9ca3af;
          font-size: 0.9rem;
          margin: 0;
        }
        .cta-box {
          background: linear-gradient(
            135deg,
            rgba(124, 58, 237, 0.2),
            rgba(236, 72, 153, 0.2)
          );
          padding: 2rem;
          border-radius: 1rem;
          border: 1px solid rgba(168, 85, 247, 0.3);
        }
        .cta-text {
          color: #d1d5db;
          font-size: 1.1rem;
          margin: 0;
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
      `}</style>
    </section>
  );
};

export default ContactSection;
