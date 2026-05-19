import { Link, useLocation } from "react-router-dom";
import { ShieldAlert, PlusCircle, Brain, LogIn, UserPlus } from "lucide-react";

const Navbar = () => {
  const location = useLocation();
  const path = location.pathname;

  return (
    <nav className="navbar">
      <Link to="/" className="nav-brand">
        <ShieldAlert size={28} />
        AI Complaint Hub
      </Link>
      <div className="nav-links">
        <Link to="/add" className="nav-link" style={path === '/add' ? { color: 'var(--color-yellow)' } : {}}>
          <PlusCircle size={18} /> Add
        </Link>
        <Link to="/ai" className="nav-link" style={path === '/ai' ? { color: 'var(--color-yellow)' } : {}}>
          <Brain size={18} /> AI
        </Link>
        <Link to="/login" className="nav-link" style={path === '/login' ? { color: 'var(--color-yellow)' } : {}}>
          <LogIn size={18} /> Login
        </Link>
        <Link to="/signup" className="nav-link" style={path === '/signup' ? { color: 'var(--color-yellow)' } : {}}>
          <UserPlus size={18} /> Signup
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
