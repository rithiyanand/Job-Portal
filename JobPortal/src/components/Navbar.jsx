import { NavLink, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "../styles/Index.css";

const Navbar = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You will be logged out!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, Logout",
      cancelButtonText: "Cancel"
    }).then((result) => {
      if (result.isConfirmed) {
        // remove auth data
        localStorage.removeItem("token");
        localStorage.removeItem("user");

        Swal.fire({
          icon: "success",
          title: "Logged out!",
          text: "You have been logged out successfully.",
          timer: 1500,
          showConfirmButton: false
        });

        // ✅ ONLY navigate (NO reload)
        setTimeout(() => {
          navigate("/login");
        }, 1500);
      }
    });
  };

  return (
    <nav className="navbar navbar-expand-lg sticky-top bg-white shadow-sm">
      <div className="container">
        <NavLink className="navbar-brand fw-bold" to="/">
          + JOBPORTAL
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#mainNav"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="mainNav">
          <ul className="navbar-nav ms-auto align-items-center">
            <li className="nav-item">
              <NavLink className="nav-link" to="/">Home</NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link" to="/companies">Companies</NavLink>
            </li>

            {token ? (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/profile">Profile</NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" to="/applies">Applies</NavLink>
                </li>

                <li className="nav-item">
                  <button
                    onClick={handleLogout}
                    className="btn btn-outline-danger btn-sm ms-lg-2 rounded-pill px-3"
                  >
                    Logout
                  </button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item">
                  <NavLink className="nav-link" to="/login">Login</NavLink>
                </li>

                <li className="nav-item">
                  <NavLink className="nav-link" to="/register">Register</NavLink>
                </li>
              </>
            )}

            <li className="nav-item ms-lg-3">
              <NavLink className="nav-link btn-post" to="/PostAJob">
                Post a Job
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link btn-want" to="/WantAJob">
                Want a Job
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;