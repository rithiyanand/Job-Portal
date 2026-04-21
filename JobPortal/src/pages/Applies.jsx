import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'animate.css';
import '../styles/Index.css';

const Applies = () => {
  const [applicationHistory, setApplicationHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchApplies = async () => {
      try {
        // 1. Get the token from localStorage
        const token = localStorage.getItem('token');
        
        // 2. Pass the token in the headers
        const response = await axios.get('http://localhost:5000/api/auth/my-applies', {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        
        setApplicationHistory(response.data);
      } catch (error) {
        console.error("Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchApplies();
  }, []);

  const getStatusClass = (status) => {
    switch (status?.toLowerCase()) {
      case 'pending': return 'status-pending';
      case 'interview': return 'status-interview';
      case 'selected': return 'status-selected';
      default: return 'status-pending';
    }
  };

  return (
    <div className="applies-page" style={{ marginTop: "100px" }}>
      <header className="py-5 bg-white border-bottom mb-5">
        <div className="container text-center animate__animated animate__fadeInDown">
          <h1 className="display-5 fw-bold text-dark">Application History</h1>
          <p className="text-muted">Track your progress in real-time</p>
        </div>
      </header>

      <section className="container mb-5">
        <div className="row g-4">
          {loading ? (
             <div className="text-center py-5">
               <div className="spinner-border text-primary" role="status"></div>
               <h4 className="mt-3 text-muted">Syncing with MongoDB...</h4>
             </div>
          ) : applicationHistory.length === 0 ? (
            <div className="text-center py-5 animate__animated animate__fadeInUp">
              <div className="mb-4">
                <i className="fas fa-folder-open fa-4x" style={{ color: '#cbd5e1' }}></i>
              </div>
              <h3 className="fw-bold">No Applications Found</h3>
              <p className="text-muted mb-4">You haven't applied to any jobs yet.</p>
              <button onClick={() => window.location.href='/wantajob'} className="btn btn-dark px-5 py-3 fw-bold rounded-pill shadow-sm">
                Explore Jobs
              </button>
            </div>
          ) : (
            applicationHistory.map((app, index) => (
              <div key={app._id} className={`col-12 animate__animated animate__fadeInUp`} style={{ animationDelay: `${index * 0.1}s` }}>
                <div className="apply-card d-md-flex align-items-center justify-content-between p-4 bg-white shadow-sm rounded-4 border">
                  
                  <div className="d-flex align-items-center">
                    <div className="company-icon-sm bg-light text-dark me-4 d-flex align-items-center justify-content-center rounded-3" style={{width: '60px', height: '60px', border: '1px solid #e2e8f0'}}>
                      <i className="fas fa-briefcase fa-xl"></i>
                    </div>
                    <div>
                      <h5 className="fw-bold mb-1 text-dark">{app.role}</h5>
                      <p className="text-muted mb-0 small">
                        <i className="fas fa-building me-1"></i> {app.company} 
                        <span className="mx-2">•</span> 
                        <i className="fas fa-calendar-alt me-1"></i> {new Date(app.createdAt || app.appliedAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 mt-md-0">
                    <span className={`status-badge ${getStatusClass(app.status)} px-4 py-2 rounded-pill fw-bold`}>
                      {app.status || "Pending"}
                    </span>
                  </div>

                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};

export default Applies;