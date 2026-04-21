import React, { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import axios from 'axios';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import 'animate.css';
import "../styles/Index.css";

const MySwal = withReactContent(Swal);

const ApplyPage = () => {
    const location = useLocation();
    const navigate = useNavigate();
    
    // Retrieves job details from navigation state
    const jobInfo = location.state || { jobTitle: "MERN Developer", company: "Generic Tech" };

    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        phone: '',
        experience: '',
        expectedCTC: '',
        noticePeriod: 'Immediate',
        portfolio: '',
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            // 1. Retrieve the token from localStorage
            const token = localStorage.getItem('token');

            // 2. Send the POST request with Authorization Headers
            const response = await axios.post('http://localhost:5000/api/auth/apply', {
                ...formData,
                role: jobInfo.jobTitle,
                company: jobInfo.company,
                status: "Pending"
            }, {
                headers: {
                    // This tells the backend WHO is applying so it shows up in your history
                    Authorization: `Bearer ${token}` 
                }
            });

            MySwal.fire({
                title: <strong className="fw-bold">Application Sent!</strong>,
                html: <i>Successfully applied for {jobInfo.jobTitle} at {jobInfo.company}</i>,
                icon: 'success',
                confirmButtonColor: '#2563eb',
                confirmButtonText: 'View My Applications'
            }).then((result) => {
                if (result.isConfirmed) {
                    navigate('/applies');
                }
            });

        } catch (error) {
            console.error("Submission Error:", error);
            
            MySwal.fire({
                title: 'Submission Failed',
                text: error.response?.data?.error || "Could not save application. Please ensure you are logged in.",
                icon: 'error',
                confirmButtonColor: '#d33'
            });
        }
    };

    return (
        <div className="apply-page-wrapper">
            <div className="container" style={{ marginTop: "40px", marginBottom: "40px" }}>
                <div className="row justify-content-center">
                    <div className="col-lg-10 shadow-lg p-0 bg-white rounded-4 overflow-hidden border animate__animated animate__fadeInUp">
                        
                        <div className="apply-header p-5 text-white d-flex justify-content-between align-items-center">
                            <div className="animate__animated animate__fadeInLeft animate__delay-1s">
                                <h2 className="mb-0 fw-bold display-6">Application Form</h2>
                                <p className="mb-0 opacity-75 lead">Position: {jobInfo.jobTitle} • {jobInfo.company}</p>
                            </div>
                            <div className="animate__animated animate__zoomIn animate__delay-1s d-none d-md-block">
                                <i className="fas fa-paper-plane fa-4x opacity-25"></i>
                            </div>
                        </div>

                        <form onSubmit={handleSubmit} className="p-5 animate__animated animate__fadeIn animate__delay-1s">
                            <div className="row g-4">
                                <div className="col-md-6">
                                    <div className="input-group-modern">
                                        <label className="form-label fw-bold small text-muted">FULL NAME</label>
                                        <input type="text" name="fullName" className="form-control" required onChange={handleChange} placeholder="John Doe" />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="input-group-modern">
                                        <label className="form-label fw-bold small text-muted">EMAIL ADDRESS</label>
                                        <input type="email" name="email" className="form-control" required onChange={handleChange} placeholder="john@example.com" />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="input-group-modern">
                                        <label className="form-label fw-bold small text-muted">PHONE NUMBER</label>
                                        <input type="tel" name="phone" className="form-control" required onChange={handleChange} placeholder="+91 XXXX XXX XXX" />
                                    </div>
                                </div>
                                <div className="col-md-6">
                                    <div className="input-group-modern">
                                        <label className="form-label fw-bold small text-muted">PORTFOLIO / GITHUB</label>
                                        <input type="url" name="portfolio" className="form-control" onChange={handleChange} placeholder="https://github.com/yourname" />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="input-group-modern">
                                        <label className="form-label fw-bold small text-muted">EXPERIENCE</label>
                                        <input type="text" name="experience" className="form-control" required onChange={handleChange} placeholder="e.g. 2 Years" />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="input-group-modern">
                                        <label className="form-label fw-bold small text-muted">EXPECTED CTC</label>
                                        <input type="text" name="expectedCTC" className="form-control" required onChange={handleChange} placeholder="e.g. 8 LPA" />
                                    </div>
                                </div>
                                <div className="col-md-4">
                                    <div className="input-group-modern">
                                        <label className="form-label fw-bold small text-muted">NOTICE PERIOD</label>
                                        <select name="noticePeriod" className="form-select" onChange={handleChange}>
                                            <option value="Immediate">Immediate</option>
                                            <option value="15 Days">15 Days</option>
                                            <option value="30 Days">30 Days</option>
                                            <option value="90 Days">90 Days</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            <div className="text-center mt-5">
                                <button type="submit" className="apply-submit-btn">
                                    SUBMIT FULL APPLICATION <i className="fas fa-check-circle ms-2"></i>
                                </button>
                                <p className="mt-3 text-muted small">Your data is secured and will be shared only with {jobInfo.company}.</p>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApplyPage;