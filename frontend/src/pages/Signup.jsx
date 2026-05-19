import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus } from "lucide-react";
import API from "../api/api";

const Signup = () => {
  const [form, setForm] = useState({ name:"", email:"", password:"" });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/auth/signup", form);
      alert("Signup Success");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.error || "Signup Failed");
    }
  };

  return (
    <div className="card card-form">
      <h2>Create Account</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input 
            placeholder="John Doe" 
            value={form.name}
            onChange={(e)=>setForm({...form, name: e.target.value})}
            required
          />
        </div>
        <div className="form-group">
          <label>Email Address</label>
          <input 
            type="email"
            placeholder="john@example.com" 
            value={form.email}
            onChange={(e)=>setForm({...form, email: e.target.value})}
            required
          />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input 
            type="password" 
            placeholder="Create a strong password" 
            value={form.password}
            onChange={(e)=>setForm({...form, password: e.target.value})}
            required
          />
        </div>
        <button type="submit" className="btn btn-primary" style={{ marginTop: '1rem' }}>
          <UserPlus size={20} /> Signup
        </button>
      </form>
    </div>
  );
};

export default Signup;
