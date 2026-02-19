import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        Trip Planner
      </Link>
      <div className="navbar-links">
        {user ? (
          <>
            <Link to="/dashboard">My Trips</Link>
            <Link to="/trips/new">New Trip</Link>
            <span className="navbar-user">{user.name}</span>
            <button onClick={logout} className="btn-logout">
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link>
            <Link to="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}
