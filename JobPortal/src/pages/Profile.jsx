import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import 'animate.css';
import "../styles/Index.css"; 

const MySwal = withReactContent(Swal);

const Profile = () => {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    stack: '',
    bio: '',
    github: ''
  });

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/auth/me', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(res.data.user);
      setFormData({
        name: res.data.user.name,
        stack: res.data.user.stack || 'MERN Stack Developer',
        bio: res.data.user.bio || 'Building modern web applications.',
        github: res.data.user.github || ''
      });
      setLoading(false);
    } catch (err) {
      console.error("Failed to fetch profile", err);
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');

      await axios.put('http://localhost:5000/api/auth/update-profile', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });

      setIsEditing(false);
      fetchProfile();

      MySwal.fire({
        title: <strong className="fw-bold text-dark">Profile Updated!</strong>,
        html: <i>Your professional portfolio is up to date.</i>,
        icon: 'success',
        confirmButtonColor: '#000',
        customClass: { popup: 'rounded-4' },
        showClass: { popup: 'animate__animated animate__fadeIn' }
      });

    } catch (err) {
      console.error("Update error:", err);

      MySwal.fire({
        title: 'Error',
        text: err.response?.data?.error || err.message || 'Update failed',
        icon: 'error'
      });
    }
  };

  if (loading) return <div className="text-center mt-5">Loading Developer Portfolio...</div>;

  return (
    <div className="portfolio-page-wrapper">
      <div className="container animate__animated animate__fadeIn">
        
        <div className="portfolio-card-header animate__animated animate__slideInDown shadow-lg">
          <div className="p-4 d-flex justify-content-between align-items-center">
            <div className="branding-section">
                <h1 className="display-6 fw-bold text-white mb-0">JOBPORTAL Profile</h1>
                <p className="lead text-white-50">Manage your professional identity.</p>
            </div>
            <button 
                onClick={() => setIsEditing(!isEditing)} 
                className="btn btn-outline-light btn-sm rounded-pill px-4"
            >
              {isEditing ? 'View Portfolio' : 'Edit Profile'}
            </button>
          </div>
        </div>

        <div className="row mt-4">
            
            <div className="col-lg-5 animate__animated animate__fadeInLeft animate__delay-1s mb-4">
                <div className="portfolio-content-card h-100 p-5 shadow-lg">
                    <div className="form-header text-center mb-5 branding-panel">
                        <div className="brand-icon-wrapper branding-inner rounded-circle mb-4 bg-primary-subtle text-primary p-4 d-inline-block">
                            <i className="fas fa-user fa-3x branding-panel"></i>
                        </div>
                        <h2 className="fw-bold text-dark">{profile.name}</h2>
                        <span className="badge bg-primary px-3 py-2 rounded-pill text-uppercase">
                          {formData.stack}
                        </span>
                    </div>
                    <h5 className="fw-bold mb-3 tracking-tight text-dark">About Me</h5>
                    <p className="text-muted leading-relaxed mb-5">
                      {isEditing ? 'Provide a brief summary of your skills and career aspirations.' : formData.bio}
                    </p>
                    <div className="mt-auto text-center branding-footer pt-3 border-top">
                        <small className="text-white-50 px-3">JOBPORTAL Developer Network</small>
                    </div>
                </div>
            </div>

            <div className="col-lg-7 animate__animated animate__fadeInRight animate__delay-1s mb-4">
                <div className="portfolio-content-card h-100 p-5 shadow-lg bg-white">
                    {!isEditing ? (
                        <div className="animate__animated animate__fadeIn">
                          <h5 className="fw-bold mb-4 tracking-tight text-dark">Contact & Portfolio</h5>
                          <div className="row g-4">
                            <div className="col-md-12">
                                <div className="detail-box p-4 border rounded-3 bg-light custom-floating">
                                    <small className="text-muted d-block">Verified Email</small>
                                    <span className="fw-bold text-dark">{profile.email}</span>
                                </div>
                            </div>
                            <div className="col-md-12">
                                <div className="detail-box p-4 border rounded-3 bg-light custom-floating">
                                    <small className="text-muted d-block">GitHub Portfolio</small>
                                    <a href={formData.github} target="_blank" rel="noreferrer" className="auth-link text-primary fw-bold">
                                      {formData.github ? 'View GitHub Profile' : 'Not Linked'}
                                    </a>
                                </div>
                            </div>
                          </div>
                        </div>
                    ) : (
                        <form onSubmit={handleUpdate} className="animate__animated animate__fadeInUp">
                            <h5 className="fw-bold mb-5 tracking-tight text-dark text-center">Edit Professional Identity</h5>
                            <div className="row g-4">
                              <div className="col-md-6 custom-floating">
                                <label className="form-label fw-bold small text-muted">DISPLAY NAME</label>
                                <input 
                                  type="text" 
                                  className="form-control rounded-pill" 
                                  value={formData.name} 
                                  onChange={(e) => setFormData({...formData, name: e.target.value})} 
                                />
                              </div>
                              <div className="col-md-6 custom-floating">
                                <label className="form-label fw-bold small text-muted">TECH STACK</label>
                                <select 
                                  className="form-select rounded-pill" 
                                  value={formData.stack} 
                                  onChange={(e) => setFormData({...formData, stack: e.target.value})}
                                >
                                  <option value="MERN Stack Developer">MERN Stack Developer</option>
                                  <option value="Frontend Developer (React)">Frontend Developer (React)</option>
                                  <option value="Backend Developer (Node.js)">Backend Developer (Node.js)</option>
                                  <option value="Full Stack Developer">Full Stack Developer</option>
                                </select>
                              </div>
                              <div className="col-12 custom-floating">
                                <label className="form-label fw-bold small text-muted">BIO / INTRODUCTION</label>
                                <textarea 
                                  className="form-control rounded-4" 
                                  rows="4" 
                                  value={formData.bio} 
                                  onChange={(e) => setFormData({...formData, bio: e.target.value})}
                                ></textarea>
                              </div>
                              <div className="col-12 custom-floating">
                                <label className="form-label fw-bold small text-muted">GITHUB URL</label>
                                <input 
                                  type="url" 
                                  className="form-control rounded-pill" 
                                  placeholder="https://github.com/yourname"
                                  value={formData.github} 
                                  onChange={(e) => setFormData({...formData, github: e.target.value})}
                                />
                              </div>
                            </div>
                            <button type="submit" className="login-btn real-app-btn w-100 mt-5 py-3 fw-bold rounded-pill">
                              Save Changes
                            </button>
                        </form>
                    )}
                </div>
            </div>

        </div>
      </div>
    </div>
  );
};

export default Profile;