import React, { useEffect, useState } from 'react';
import Swal from 'sweetalert2';
import withReactContent from 'sweetalert2-react-content';
import 'animate.css';
import "../styles/Index.css";
import API from "../api"; // ✅ use centralized API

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

      const res = await API.get('/api/auth/me', {   // ✅ FIXED
        headers: { Authorization: `Bearer ${token}` }
      });

      setProfile(res.data.user);

      setFormData({
        name: res.data.user.name,
        stack: res.data.user.stack || 'MERN Stack Developer',
        bio: res.data.user.bio || 'Building modern web applications.',
        github: res.data.user.github || ''
      });

    } catch (err) {
      console.error("Failed to fetch profile", err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem('token');

      await API.put('/api/auth/update-profile', formData, {   // ✅ FIXED
        headers: { Authorization: `Bearer ${token}` }
      });

      setIsEditing(false);
      fetchProfile();

      MySwal.fire({
        title: <strong>Profile Updated!</strong>,
        text: "Your profile has been updated successfully.",
        icon: 'success'
      });

    } catch (err) {
      console.error("Update error:", err);

      MySwal.fire({
        title: 'Error',
        text: err.response?.data?.error || 'Update failed',
        icon: 'error'
      });
    }
  };

  if (loading) return <div className="text-center mt-5">Loading Profile...</div>;

  return (
    <div className="portfolio-page-wrapper">
      <div className="container">

        <h2 className="text-center mb-4">Profile</h2>

        {!isEditing ? (
          <div className="card p-4 shadow">
            <h4>{profile.name}</h4>
            <p><strong>Email:</strong> {profile.email}</p>
            <p><strong>Stack:</strong> {formData.stack}</p>
            <p><strong>Bio:</strong> {formData.bio}</p>
            <p>
              <strong>GitHub:</strong>{" "}
              {formData.github ? (
                <a href={formData.github} target="_blank" rel="noreferrer">
                  View Profile
                </a>
              ) : "Not added"}
            </p>

            <button className="btn btn-dark mt-3" onClick={() => setIsEditing(true)}>
              Edit Profile
            </button>
          </div>
        ) : (
          <form onSubmit={handleUpdate} className="card p-4 shadow">
            
            <input
              className="form-control mb-3"
              value={formData.name}
              onChange={(e) => setFormData({...formData, name: e.target.value})}
              placeholder="Name"
            />

            <input
              className="form-control mb-3"
              value={formData.stack}
              onChange={(e) => setFormData({...formData, stack: e.target.value})}
              placeholder="Tech Stack"
            />

            <textarea
              className="form-control mb-3"
              value={formData.bio}
              onChange={(e) => setFormData({...formData, bio: e.target.value})}
              placeholder="Bio"
            />

            <input
              className="form-control mb-3"
              value={formData.github}
              onChange={(e) => setFormData({...formData, github: e.target.value})}
              placeholder="GitHub URL"
            />

            <button className="btn btn-success">Save</button>

          </form>
        )}

      </div>
    </div>
  );
};

export default Profile;