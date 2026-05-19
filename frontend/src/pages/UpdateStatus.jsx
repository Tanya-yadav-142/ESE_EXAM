import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import { RefreshCcw } from "lucide-react";
import API from "../api/api";

const UpdateStatus = () => {
  const { id } = useParams();
  const [status, setStatus] = useState("");
  const navigate = useNavigate();

  const update = async (e) => {
    e.preventDefault();
    try {
      await API.put(`/complaints/${id}`, { status });
      alert("Status Updated Successfully");
      navigate("/");
    } catch (err) {
      alert("Failed to update status");
    }
  };

  const statusOptions = ["Pending", "In Progress", "Resolved", "Rejected"];

  return (
    <div className="card card-form">
      <h2>Update Complaint Status</h2>
      <form onSubmit={update}>
        <div className="form-group">
          <label>New Status</label>
          <select value={status} required onChange={(e)=>setStatus(e.target.value)}>
            <option value="" disabled>Select a new status</option>
            {statusOptions.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <button type="submit" className="btn btn-primary">
          <RefreshCcw size={18} /> Update Status
        </button>
      </form>
    </div>
  );
};

export default UpdateStatus;
