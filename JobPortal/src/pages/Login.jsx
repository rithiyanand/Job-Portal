import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import 'animate.css';
import "../styles/Index.css"; 

const MySwal = withReactContent(Swal);

const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('user', JSON.stringify(res.data.user));

      MySwal.fire({
        title: <strong className="fw-bold">Login Successful!</strong>,
        html: <i>Welcome back, {res.data.user.name}!</i>,
        icon: 'success',
        timer: 1500,
        showConfirmButton: false,
        timerProgressBar: true,
      }).then(() => {
        navigate('/');
        window.location.reload();
      });

    } catch (err) {
      MySwal.fire({
        title: 'Login Failed',
        text: err.response?.data?.msg || "Invalid Credentials",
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
                    <i className="fas fa-rocket fa-3x"></i>
                </div>
                <h1 className="fw-bold text-white mt-4">Hi There!</h1>
                <p className="text-white-50">Enter your details and start your journey with us.</p>
                
                <div className="branding-dots">
                    <span></span><span></span><span></span>
                </div>
             </div>
          </div>

          {/* Right Side: Form Panel */}
          <div className="col-md-7 d-flex align-items-center bg-white">
            <div className="login-form-box p-5 w-100 animate__animated animate__fadeInRight animate__delay-1s">
              <div className="mb-5">
                <h2 className="fw-bold text-dark mb-2">Welcome Back</h2>
                <p className="text-muted">Log in to your account to continue</p>
              </div>

              <form onSubmit={handleLogin}>
                <div className="input-field-modern mb-4">
                  <i className="fas fa-envelope"></i>
                  <input 
                    type="email" 
                    placeholder="Email Address" 
                    required 
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>

                <div className="input-field-modern mb-4">
                  <i className="fas fa-lock"></i>
                  <input 
                    type="password" 
                    placeholder="Password" 
                    required 
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                  />
                </div>

                <button type="submit" className="login-submit-btn shadow-lg">
                  SIGN IN <i className="fas fa-arrow-right ms-2"></i>
                </button>
              </form>

              <div className="text-center mt-5">
                <p className="small text-muted">
                  Don't have an account? <Link to="/register" className="fw-bold text-primary text-decoration-none">Sign Up</Link>
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default Login;