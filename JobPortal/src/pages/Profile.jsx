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
  <div className="min-vh-100 bg-light d-flex align-items-center justify-content-center">
    <div className="container">

      {/* PROFILE CARD */}
      <div className="card shadow-lg border-0 rounded-4 overflow-hidden">

        {/* HEADER */}
        <div className="bg-dark text-white text-center p-5 position-relative">
          <div className="profile-avatar">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <h3 className="mt-3">{profile.name}</h3>
          <p className="mb-0 opacity-75">{formData.stack}</p>
        </div>

        {/* BODY */}
        {!isEditing ? (
          <div className="p-4">

            <div className="row mb-3">
              <div className="col-md-6">
                <p><strong>Email:</strong><br /> {profile.email}</p>
              </div>
              <div className="col-md-6">
                <p><strong>GitHub:</strong><br />
                  {formData.github ? (
                    <a href={formData.github} target="_blank" rel="noreferrer">
                      {formData.github}
                    </a>
                  ) : "Not added"}
                </p>
              </div>
            </div>

            <div className="mb-3">
              <strong>Bio:</strong>
              <p className="text-muted">{formData.bio}</p>
            </div>

            <button 
              className="btn btn-dark w-100"
              onClick={() => setIsEditing(true)}
            >
              ✏️ Edit Profile
            </button>

          </div>
        ) : (
          <div className="p-4 animate__animated animate__fadeIn">

            <form onSubmit={handleUpdate}>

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
                rows="3"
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

              <div className="d-flex gap-2">
                <button className="btn btn-success w-100">Save</button>
                <button 
                  type="button"
                  className="btn btn-secondary w-100"
                  onClick={() => setIsEditing(false)}
                >
                  Cancel
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  </div>
);
};

export default Profile;