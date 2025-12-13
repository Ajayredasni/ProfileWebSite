import React from "react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer py-4">
      <div className="container">
        <div className="text-center">
          <p className="footer-text mb-2">
            <span className="me-2">© {currentYear} Ajay Redasni.</span>
            <span className="d-none d-md-inline mx-2">|</span>
            <span className="d-block d-md-inline mt-2 mt-md-0">
              Built with{" "}
              <i className="bi bi-heart-fill text-danger animate-pulse"></i>{" "}
              using
              <i className="bi bi-code-slash text-purple ms-1"></i> React &
              Bootstrap
            </span>
          </p>

          <p className="location-text mb-2">
            <i className="bi bi-geo-alt-fill me-1"></i>
            Pune, Maharashtra, India
          </p>

          <p className="made-with mb-3">
            <i className="bi bi-cup-hot-fill me-1"></i>
            Powered by coffee and code
          </p>

          <div className="footer-divider"></div>
        </div>
      </div>

      <style jsx>{`
        .footer {
          background: rgba(15, 23, 42, 0.8);
          border-top: 1px solid rgba(168, 85, 247, 0.2);
          color: #9ca3af;
        }
        .footer-text {
          font-size: 0.95rem;
          color: #9ca3af;
          margin: 0;
        }
        .text-purple {
          color: #a855f7;
        }
        .text-danger {
          animation: pulse 2s infinite;
        }
        @keyframes pulse {
          0%,
          100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.8;
            transform: scale(1.1);
          }
        }
        .location-text {
          font-size: 0.85rem;
          color: #6b7280;
          margin: 0;
        }
        .made-with {
          font-size: 0.8rem;
          color: #6b7280;
          margin: 0;
        }
        .footer-divider {
          width: 80px;
          height: 3px;
          background: linear-gradient(135deg, #7c3aed, #ec4899);
          border-radius: 10px;
          margin: 1rem auto 0;
        }
      `}</style>
    </footer>
  );
};

export default Footer;
