import { NavLink } from "react-router-dom"; // ✅ ADD THIS
import "../styles/Index.css";

const Footer = () => {
  return (
    <footer className="main-footer">
      <div className="container">
        <div className="row">
          
          <div className="col-lg-3 col-md-6 mb-5">
            <h5 className="footer-heading">About JobPortal</h5>
            <p>Connecting talented developers with top tech companies across India.</p>
            <div className="mt-4">
              <a href="#" className="social-circle"><i className="fab fa-twitter"></i></a>
              <a href="#" className="social-circle"><i className="fab fa-facebook-f"></i></a>
              <a href="#" className="social-circle"><i className="fab fa-instagram"></i></a>
            </div>
          </div>

          {/* ✅ EMPLOYERS */}
          <div className="col-lg-3 col-md-6 mb-5 px-lg-5">
            <h5 className="footer-heading">Employers</h5>
            <ul className="footer-links-list">
              <li><NavLink to="/">How it works</NavLink></li>
              <li><NavLink to="/register">Register</NavLink></li>
              <li><NavLink to="/PostAJob">Post a Job</NavLink></li>
            </ul>
          </div>

          {/* ✅ WORKERS */}
          <div className="col-lg-3 col-md-6 mb-5 px-lg-5">
            <h5 className="footer-heading">Workers</h5>
            <ul className="footer-links-list">
              <li><NavLink to="/">How it works</NavLink></li>
              <li><NavLink to="/register">Register</NavLink></li>
              <li><NavLink to="/WantAJob">Job Search</NavLink></li>
            </ul>
          </div>

          {/* CONTACT */}
          <div className="col-lg-3 col-md-6 mb-5">
            <h5 className="footer-heading">Contact Us</h5>
            <div className="contact-info">
              <p className="d-flex align-items-start mb-3">
                <i className="fas fa-map-marker-alt mt-1 me-3"></i>
                <span>105, Avinashi Rd, P N Palayam, Coimbatore, TN 641018</span>
              </p>
              <p className="mb-3"><i className="fas fa-phone me-3"></i> +91 422 224 8888</p>
              <p><i className="fas fa-envelope me-3"></i> support@jobportal.com</p>
            </div>
          </div>

        </div>

        <div className="copyright-text text-center text-muted">
          <p className="mb-0">
            Copyright © 2026 All rights reserved | MERN Portfolio Project
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;  