import { Link } from "react-router-dom";
import { Train, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="grid grid-4">
          <div>
            <div className="logo" style={{ color: "var(--white)" }}>
              <Train size={24} color="var(--orange-500)" />
              Rail<span>Connect</span>
            </div>
            <p className="mt-1">
              Search trains, book tickets and manage your journeys, all in one place.
            </p>
          </div>

          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/search">Search Trains</Link></li>
              <li><Link to="/my-bookings">My Bookings</Link></li>
            </ul>
          </div>

          <div>
            <h4>Account</h4>
            <ul>
              <li><Link to="/login">Login</Link></li>
              <li><Link to="/register">Register</Link></li>
            </ul>
          </div>

          <div>
            <h4>Contact</h4>
            <ul>
              <li className="flex gap-1"><Mail size={16} /> support@railconnect.com</li>
              <li className="flex gap-1"><Phone size={16} /> +91 98765 43210</li>
              <li className="flex gap-1"><MapPin size={16} /> Bengaluru, India</li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          © {new Date().getFullYear()} RailConnect | Train Ticket Management System
        </div>
      </div>
    </footer>
  );
}
