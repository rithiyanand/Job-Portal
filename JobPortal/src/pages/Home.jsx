import React, { useEffect, useState } from 'react';
import "../styles/Index.css";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [jobs, setJobs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchInput, setSearchInput] = useState("");
  const [category, setCategory] = useState("All Categories");
  const [locationInput, setLocationInput] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://remotive.com/api/remote-jobs")
      .then(res => res.json())
      .then(data => {
        const shuffled = data.jobs.sort(() => 0.5 - Math.random());
        setJobs(shuffled.slice(0, 7));
        setSuggestions(data.jobs); // used for live suggestions
        setLoading(false);
      });
  }, []);

  // ✅ LIVE FILTERED SUGGESTIONS
  const filteredSuggestions = suggestions
    .filter((job) =>
      job.title?.toLowerCase().includes(searchInput.toLowerCase())
    )
    .slice(0, 5);

  const handleSearch = (customSearch) => {
    const finalSearch = typeof customSearch === 'string' ? customSearch : searchInput;

    if (!finalSearch.trim() && category === "All Categories" && !locationInput.trim()) {
      setError("Please enter a job title, location, or select a category");
      return;
    }

    setError("");

    const params = new URLSearchParams();
    if (finalSearch) params.append("search", finalSearch);
    if (category !== "All Categories") params.append("category", category);
    if (locationInput) params.append("location", locationInput);

    navigate(`/wantajob?${params.toString()}`);
  };

  return (
    <div className="home-page">
      <header className="hero-section text-center">
        <div className="container">
          <p className="animate__animated animate__fadeInDown fs-4">
            We have 850,000+ great job offers you deserve!
          </p>
          <h1 className="animate__animated animate__zoomIn">
            Your Dream Job <br /> is Waiting
          </h1>

          <div className="modern-search-box shadow-lg mt-4">
            
            {/* 🔍 SEARCH INPUT WITH SUGGESTIONS */}
            <div className="search-input-wrapper position-relative">
              <i className="fas fa-search search-icon"></i>

              <input
                type="text"
                className="search-input"
                placeholder="Search jobs, skills, companies..."
                value={searchInput}
                onChange={(e) => {
                  setSearchInput(e.target.value);
                  setError("");
                }}
              />

              {/* ✅ SUGGESTIONS DROPDOWN */}
              {searchInput && filteredSuggestions.length > 0 && (
                <div className="suggestions-box">
                  {filteredSuggestions.map((job, index) => (
                    <div
                      key={index}
                      className="suggestion-item"
                      onClick={() => handleSearch(job.title)}
                    >
                      {job.title}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <select 
              className="search-select"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option>All Categories</option>
              <option>Software Development</option>
              <option>Customer Service</option>
              <option>Design</option>
              <option>Marketing</option>
            </select>

            <div className="search-location">
              <i className="fas fa-map-marker-alt"></i>
              <input 
                type="text" 
                placeholder="Location" 
                value={locationInput}
                onChange={(e) => setLocationInput(e.target.value)}
              />
            </div>

            <button className="search-btn" onClick={handleSearch}>
              Search
            </button>
          </div>

          {error && <p className="search-error text-danger mt-2">{error}</p>}
        </div>
      </header>

      {/* 🔽 REMAINING CODE UNCHANGED */}
      <section className="py-5 bg-light">
        <div className="container py-5">
          <div className="text-center mb-5">
            <h6 className="text-primary fw-bold text-uppercase">Recently Added</h6>
            <h2 className="display-4 fw-bold">Recent Jobs</h2>
          </div>

          {loading ? (
            <p className="text-center">Loading jobs...</p>
          ) : (
            <>
              {jobs.map((job, index) => (
                <div key={index} className="bg-white p-4 rounded-3 shadow-sm d-md-flex align-items-center justify-content-between mb-4">
                  <div className="d-flex align-items-center">
                    <img
                      src={`https://ui-avatars.com/api/?name=${job.company_name}&background=0D8ABC&color=fff`}
                      alt="logo"
                      style={{ width: "60px", height: "60px", borderRadius: "8px" }}
                      className="me-4"
                    />
                    <div>
                      <h3 className="mb-1">{job.title}</h3>
                      <p className="text-muted fs-5 mb-0">
                        {job.company_name} • {job.candidate_required_location}
                      </p>
                    </div>
                  </div>

                  <div className="mt-3 mt-md-0">
                    <span className="badge bg-info-subtle text-info p-2 px-3 rounded-pill me-3">{job.job_type}</span>
                    <button
                      className="btn btn-primary btn-lg px-5"
                      onClick={() => navigate("/apply", { state: { jobTitle: job.title, company: job.company_name } })}
                    >
                      Apply
                    </button>
                  </div>
                </div>
              ))}

              <div className="text-center mt-4">
                <button className="view-more-btn" onClick={() => navigate("/wantajob")}>
                  View More Jobs
                </button>
              </div>
            </>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;