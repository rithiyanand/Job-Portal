import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import 'animate.css';
import "../styles/Index.css"; 

const MySwal = withReactContent(Swal);

const Register = () => {
  const [formData, setFormData] = useState({ 
    username: '', email: '', password: '', confirmPassword: '' 
  });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (formData.password && formData.confirmPassword) {
      if (formData.password !== formData.confirmPassword) setError("Passwords do not match");
      else if (formData.password.length < 6) setError("Min 6 characters required");
      else setError("");
    }
  }, [formData.password, formData.confirmPassword]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (error) return;

    try {
      await axios.post('http://localhost:5000/api/auth/register', {
        name: formData.username,
        email: formData.email,
        password: formData.password,
        role: "jobseeker" 
      });

      MySwal.fire({
        title: <strong className="fw-bold">Account Created!</strong>,
        html: <i>Registration successful. Please login to continue.</i>,
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
        timerProgressBar: true,
      }).then(() => {
        navigate('/login');
      });

    } catch (err) {
      MySwal.fire({
        title: 'Registration Failed',
        text: err.response?.data?.error || "Something went wrong. Please try again.",
        icon: 'error',
        confirmButtonColor: '#212529',
      });
    }
  };

  return (
    <div className="login-full-wrapper">
      <div className="login-main-card animate__animated animate__zoomIn">
        <div className="row g-0 h-100">
          
          {/* Left Side: Branding Panel */}
          <div className="col-md-5 d-none d-md-flex side-branding-panel">
             <div className="branding-inner animate__animated animate__fadeInLeft animate__delay-1s">
                <div className="icon-box-modern">
                    <i className="fas fa-user-plus fa-3x"></i>
                </div>
                <h1 className="fw-bold text-white mt-4">Join Us!</h1>
                <p className="text-white-50">Create an account to unlock your career potential.</p>
                
                <div className="branding-dots">
                    <span></span><span></span><span></span>
                </div>
             </div>
          </div>

          {/* Right Side: Form Panel */}
          <div className="col-md-7 d-flex align-items-center bg-white">
            <div className="login-form-box p-5 w-100 animate__animated animate__fadeInRight animate__delay-1s">
              <div className="mb-4">
                <h2 className="fw-bold text-dark mb-1">Create Account</h2>
                <p className="text-muted small">Fill in the details to get started</p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="input-field-modern mb-3">
                  <i className="fas fa-user"></i>
                  <input 
                    type="text" 
                    placeholder="Full Name" 
                    required 
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                  />
                </div>

                <div className="input-field-modern mb-3">
                  <i className="fas fa-envelope"></i>
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    required 
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div className="row g-2 mb-3">
                    <div className="col-6">
                        <div className="input-field-modern">
                        <i className="fas fa-lock"></i>
                        <input 
                            type="password" 
                            placeholder="Password" 
                            required 
                            className={error ? 'border-danger' : ''}
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                        />
                        </div>
                    </div>
                    <div className="col-6">
                        <div className="input-field-modern">
                        <i className="fas fa-check-circle"></i>
                        <input 
                            type="password" 
                            placeholder="Confirm" 
                            required 
                            className={error ? 'border-danger' : ''}
                            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                        />
                        </div>
                    </div>
                </div>

                {error && (
                    <div className="text-danger small mb-3 animate__animated animate__shakeX">
                        <i className="fas fa-exclamation-triangle me-1"></i> {error}
                    </div>
                )}

                <button disabled={!!error || !formData.password} type="submit" className="login-submit-btn shadow-lg">
                  REGISTER NOW <i className="fas fa-paper-plane ms-2"></i>
                </button>
              </form>

              <div className="text-center mt-4">
                <p className="small text-muted">
                  Already a user? <Link to="/login" className="fw-bold text-primary text-decoration-none">Login Here</Link>
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Register;