import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Tag, Clock, FileEdit, AlertCircle } from "lucide-react";
import API from "../api/api";

const ComplaintList = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    API.get("/complaints").then(res => setData(res.data)).catch(err => console.error(err));
  }, []);

  const getStatusBadgeClass = (status) => {
    const s = status?.toLowerCase() || '';
    if (s.includes('pending')) return 'badge-pending';
    if (s.includes('resolved') || s.includes('completed')) return 'badge-resolved';
    if (s.includes('rejected')) return 'badge-rejected';
    return 'badge-pending';
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h2 style={{ marginBottom: 0 }}>Recent Complaints</h2>
      </div>
      
      {data.length === 0 ? (
        <div className="card empty-state">
          <AlertCircle size={48} />
          <p>No complaints found. Add one to get started.</p>
        </div>
      ) : (
        <div className="complaints-grid">
          {data.map(c => (
            <div key={c._id} className="card complaint-card">
              <div className="complaint-header">
                <h3 className="complaint-title">{c.title}</h3>
                <span className={`badge ${getStatusBadgeClass(c.status)}`}>
                  {c.status || 'Pending'}
                </span>
              </div>
              
              <div className="complaint-meta">
                {c.category && (
                  <div className="meta-item">
                    <Tag size={14} /> {c.category}
                  </div>
                )}
                {c.location && (
                  <div className="meta-item">
                    <MapPin size={14} /> {c.location}
                  </div>
                )}
                <div className="meta-item">
                  <Clock size={14} /> {new Date(c.createdAt).toLocaleDateString()}
                </div>
              </div>

              <div className="complaint-desc">
                {c.description ? (c.description.length > 100 ? c.description.substring(0, 100) + '...' : c.description) : 'No description provided.'}
              </div>

              <div className="complaint-actions">
                <Link to={`/update/${c._id}`} className="btn btn-secondary" style={{ width: 'auto', padding: '0.5rem 1rem', fontSize: '0.875rem' }}>
                  <FileEdit size={16} /> Update Status
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ComplaintList;
