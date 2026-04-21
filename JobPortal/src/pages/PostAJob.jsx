import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2'; // ✅ ADD THIS
import '../styles/Index.css';

const PostAJob = () => {
  const [jobData, setJobData] = useState({
    title: '',
    company_name: '',
    candidate_required_location: '',
    job_type: 'Full-time',
    url: '#',
  });

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    
    const existingJobs = JSON.parse(localStorage.getItem('myPostedJobs')) || [];
    
    const newJob = { ...jobData, id: Date.now(), isLocal: true };
    const updatedJobs = [newJob, ...existingJobs];

    localStorage.setItem('myPostedJobs', JSON.stringify(updatedJobs));

    // ✅ REPLACE alert() WITH SWEETALERT
    Swal.fire({
      icon: 'success',
      title: 'Job Posted Successfully!',
      text: 'Your job has been added and is now live.',
      confirmButtonColor: '#28a745'
    }).then(() => {
      navigate('/wantajob'); // redirect after clicking OK
    });
  };

  return (
    <div className="container py-5" style={{marginTop: "80px"}}>
      <div className="row justify-content-center">
        <div className="col-md-6 shadow p-4 rounded bg-white">
          <h2 className="mb-4 text-center" style={{color: 'var(--primary-color)'}}>Post a Job</h2>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-bold">Job Title</label>
              <input type="text" className="form-control" required 
                onChange={(e) => setJobData({...jobData, title: e.target.value})} />
            </div>
            <div className="mb-3">
              <label className="form-label fw-bold">Company Name</label>
              <input type="text" className="form-control" required 
                onChange={(e) => setJobData({...jobData, company_name: e.target.value})} />
            </div>
            <div className="row">
                <div className="col-md-6 mb-3">
                    <label className="form-label fw-bold">Location</label>
                    <input type="text" className="form-control" placeholder="e.g. Remote / India" 
                        onChange={(e) => setJobData({...jobData, candidate_required_location: e.target.value})} />
                </div>
                <div className="col-md-6 mb-3">
                    <label className="form-label fw-bold">Job Type</label>
                    <select className="form-select" onChange={(e) => setJobData({...jobData, job_type: e.target.value})}>
                        <option>Full-time</option>
                        <option>Part-time</option>
                        <option>Contract</option>
                    </select>
                </div>
            </div>
            <button type="submit" className="btn w-100 fw-bold mt-3" 
                style={{backgroundColor: 'var(--btn-green)', color: 'white'}}>
                Post Job Now
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default PostAJob;