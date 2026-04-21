import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "../styles/Index.css";
import API from "../api"; // ✅ use API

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
    const fetchJobs = async () => {
      try {
        setLoading(true);

        // ✅ Fetch from backend
        const localRes = await API.get("/api/jobs");

        // ✅ Fetch external jobs
        const remoteRes = await fetch("https://remotive.com/api/remote-jobs");
        const remoteData = await remoteRes.json();

        // ✅ Mark backend jobs
        const backendJobs = localRes.data.map(job => ({
          ...job,
          isLocal: true
        }));

        // ✅ Combine both
        setJobs([...backendJobs, ...remoteData.jobs]);

      } catch (error) {
        console.error("Error fetching jobs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchJobs();
  }, []);

  const filteredJobs = jobs.filter((job) => {
    return job.title?.toLowerCase().includes(search.toLowerCase()) ||
           job.company_name?.toLowerCase().includes(search.toLowerCase());
  });

  const handleExploreAll = () => {
    setSearch("");
    navigate("/wantajob");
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
            <div className="text-center mt-5">
              <h4 className="text-danger mb-3">No jobs found</h4>
              <button className="btn btn-primary" onClick={handleExploreAll}>
                Explore Other Jobs
              </button>
            </div>
          ) : (
            filteredJobs.slice(0, 50).map((job, index) => (
              <div
                key={job._id || index}
                className="job-card-item shadow-sm d-md-flex align-items-center justify-content-between p-4 mb-4 bg-white rounded"
                style={{
                  borderLeft: job.isLocal
                    ? "6px solid var(--btn-green)"
                    : "6px solid var(--btn-blue)"
                }}
              >
                <div className="d-flex align-items-center">
                  <img
                    src={`https://ui-avatars.com/api/?name=${job.company_name}&background=random&color=fff`}
                    alt={job.company_name}
                    style={{ width: "60px", borderRadius: "8px" }}
                    className="me-4"
                  />
                  <div>
                    <h4>
                      {job.title}
                      {job.isLocal && (
                        <span className="badge bg-success ms-2">Your Post</span>
                      )}
                    </h4>
                    <p className="mb-0">{job.company_name}</p>
                  </div>
                </div>

                <button
                  className="btn btn-primary"
                  onClick={() =>
                    navigate("/apply", {
                      state: {
                        jobTitle: job.title,
                        company: job.company_name
                      }
                    })
                  }
                >
                  Apply Now
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </div>
  );
};

export default JobsPage;