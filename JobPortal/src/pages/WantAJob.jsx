import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/Index.css";

const JobsPage = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const location = useLocation();
  const navigate = useNavigate();

  // ✅ Read query params
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const searchQuery = params.get("search") || "";
    setSearch(searchQuery);
  }, [location.search]);

  useEffect(() => {
    setLoading(true);
    fetch("https://remotive.com/api/remote-jobs")
      .then((res) => res.json())
      .then((data) => {
        const localJobs = JSON.parse(localStorage.getItem('myPostedJobs')) || [];
        setJobs([...localJobs, ...data.jobs]);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredJobs = jobs.filter((job) => {
    return job.title?.toLowerCase().includes(search.toLowerCase()) ||
           job.company_name?.toLowerCase().includes(search.toLowerCase());
  });

  // ✅ NEW: Reset search function
  const handleExploreAll = () => {
    setSearch("");
    navigate("/wantajob"); // remove query params
  };

  return (
    <div className="jobs-page-wrapper">
      <div className="container py-5">
        <div className="text-center mb-5">
          <h2 className="jobs-title display-4">Explore All Opportunities</h2>
          <p className="text-muted">
            {loading ? "Loading..." : `Showing ${filteredJobs.length} results`}
          </p>
        </div>

        <div className="row justify-content-center mb-5">
          <div className="col-md-7">
            <input
              type="text"
              placeholder="Search jobs..."
              className="jobs-search-input-fixed w-100 p-3 shadow-sm border-0 rounded"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        <div className="job-list-container">
          {loading ? (
            <div className="text-center"><h4>Loading Jobs...</h4></div>
          ) : filteredJobs.length === 0 ? (
            
            // ✅ NEW UI when no jobs found
            <div className="text-center mt-5">
              <h4 className="text-danger mb-3">No jobs found</h4>
              <p className="text-muted mb-4">
                Try a different keyword or explore all available jobs.
              </p>

              <button
                className="btn btn-primary px-4 py-2"
                onClick={handleExploreAll}
              >
                Explore Other Jobs
              </button>
            </div>

          ) : (
            filteredJobs.slice(0, 50).map((job) => (
              <div 
                key={job.id} 
                className="job-card-item shadow-sm d-md-flex align-items-center justify-content-between p-4 mb-4 bg-white rounded"
                style={{ borderLeft: job.isLocal ? '6px solid var(--btn-green)' : '6px solid var(--btn-blue)' }}
              >
                <div className="d-flex align-items-center">
                  <div className="job-logo-box me-4">
                    <img
                      src={`https://ui-avatars.com/api/?name=${job.company_name}&background=random&color=fff`}
                      alt={job.company_name}
                      style={{width: '60px', borderRadius: '8px'}}
                    />
                  </div>
                  <div>
                    <h4 className="job-item-title mb-1">
                      {job.title} {job.isLocal && <span className="badge bg-success ms-2"></span>}
                    </h4>
                    <span className="text-primary fw-bold">{job.company_name}</span>
                  </div>
                </div>

                <div className="text-md-end">
                  <button
                    className="btn px-4 fw-bold"
                    style={{backgroundColor: 'var(--btn-blue)', color: 'white'}}
                    onClick={() => navigate("/apply", { state: { jobTitle: job.title, company: job.company_name } })}
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default JobsPage;