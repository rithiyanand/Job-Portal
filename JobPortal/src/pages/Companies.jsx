import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Index.css';

const Companies = () => {
  const companyData = [
    {
      id: 1,
      name: "Google",
      icon: "fab fa-google",
      description: "Innovating the future of Search & AI with user-centric design.",
      roles: ["Cloud Engineer", "Data Analyst", "UX Designer", "Python Dev"],
      delay: "0s"
    },
    {
      id: 2,
      name: "Microsoft",
      icon: "fab fa-microsoft",
      description: "Driving digital transformation globally through cloud solutions.",
      roles: ["Azure Expert", "MERN Developer", "Security Lead"],
      delay: "0.1s"
    },
    {
      id: 3,
      name: "Amazon",
      icon: "fab fa-amazon",
      description: "The world's most customer-centric company and AWS leader.",
      roles: ["AWS Architect", "SDE-II", "QA Analyst", "DevOps"],
      delay: "0.2s"
    }
  ];

  return (
    <div className="companies-page" style={{ marginTop: "100px" }}>
      <header className="py-5 bg-white text-center border-bottom">
        <div className="container py-4">
          <h6 className="text-primary fw-bold text-uppercase">Partner Network</h6>
          <h1 className="display-4 fw-bold">Top MNC Companies</h1>
          <p className="lead text-muted">Explore multiple roles in world-class organizations</p>
        </div>
      </header>

      <section className="container my-5">
        <div className="row g-4">
          {companyData.map((company) => (
            <div 
              key={company.id} 
              className="col-lg-4 col-md-6 animate__animated animate__fadeInUp"
              style={{ animationDelay: company.delay }}
            >
              <div className="mnc-card h-100 p-4 bg-white rounded-4 shadow-sm border">
                
                {/* Fixed Logo Container */}
                <div className="mnc-logo-container">
                  <i className={`${company.icon} company-icon-large`}></i>
                </div>
                
                <h3 className="fw-bold text-center mb-2">{company.name}</h3>
                <p className="text-muted text-center small mb-4">{company.description}</p>
                
                <div className="role-group mb-4 d-flex flex-wrap justify-content-center">
                  {company.roles.map((role, index) => (
                    <span key={index} className="role-pill">
                      {role}
                    </span>
                  ))}
                </div>
                
                <Link to="/wantajob" className="btn btn-primary w-100 rounded-pill fw-bold py-2 mt-auto">
                  Explore Roles <i className="fas fa-arrow-right ms-2"></i>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Companies;