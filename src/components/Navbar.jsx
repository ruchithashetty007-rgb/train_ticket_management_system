import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { Train, Menu, X, LogOut, User } from "lucide-react";
import { useAuth } from "../context/AuthContext.jsx";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  const close = () => setOpen(false);

  async function handleLogout() {
    close();
    await logout();
    navigate("/login");
  }

  return (
    <header className="navbar">
      <div className="container navbar-inner">
        <Link to="/" className="logo" onClick={close}>
          <Train size={26} color="var(--orange-500)" />
          Rail<span>Connect</span>
        </Link>

        <button
          className="nav-toggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <X size={26} /> : <Menu size={26} />}
        </button>

        <nav className={`nav-links ${open ? "open" : ""}`}>
          <NavLink to="/" end onClick={close}>Home</NavLink>
          <NavLink to="/search" onClick={close}>Search Trains</NavLink>

          {user && (
            <NavLink to="/my-bookings" onClick={close}>My Bookings</NavLink>
          )}
          {isAdmin && (
            <NavLink to="/admin" onClick={close}>Admin</NavLink>
          )}

          {user ? (
            <>
              <span className="text-muted flex gap-1" style={{ alignItems: "center" }}>
                <User size={16} />
                {user.email?.split("@")[0]}
              </span>
              <button className="btn btn-outline btn-sm" onClick={handleLogout}>
                <LogOut size={16} /> Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="btn btn-outline btn-sm" onClick={close}>
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm" onClick={close}>
                Sign up
              </Link>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
