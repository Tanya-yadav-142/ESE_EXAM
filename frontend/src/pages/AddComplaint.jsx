import { useState } from "react";
import { Send } from "lucide-react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";

const AddComplaint = () => {
  const [form, setForm] = useState({
    name:"", email:"", title:"", description:"", category:"", location:""
  });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/complaints", form);
      alert("Complaint Added Successfully");
      navigate("/");
    } catch (err) {
      alert("Failed to add complaint");
    }
  };

  const categories = ["Infrastructure", "Sanitation", "Noise", "Safety", "Other"];

  return (
    <div className="card" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2>Submit a New Complaint</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label>Your Name</label>
            <input placeholder="Name" required onChange={(e)=>setForm({...form, name:e.target.value})}/>
          </div>
          <div className="form-group">
            <label>Your Email</label>
            <input type="email" placeholder="Email" required onChange={(e)=>setForm({...form, email:e.target.value})}/>
          </div>
        </div>
        
        <div className="form-group">
          <label>Complaint Title</label>
          <input placeholder="Short title describing the issue" required onChange={(e)=>setForm({...form, title:e.target.value})}/>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
          <div className="form-group">
            <label>Category</label>
            <select required onChange={(e)=>setForm({...form, category:e.target.value})}>
              <option value="">Select Category</option>
              {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
            </select>
          </div>
          <div className="form-group">
            <label>Location</label>
            <input placeholder="Street or landmark" required onChange={(e)=>setForm({...form, location:e.target.value})}/>
          </div>
        </div>

        <div className="form-group">
          <label>Detailed Description</label>
          <textarea placeholder="Provide as much detail as possible..." required onChange={(e)=>setForm({...form, description:e.target.value})}/>
        </div>
        
        <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem' }}>
          <Send size={20} /> Submit Complaint
        </button>
      </form>
    </div>
  );
};

export default AddComplaint;
