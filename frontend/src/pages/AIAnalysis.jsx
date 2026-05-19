import { useState } from "react";
import { BrainCircuit, Sparkles } from "lucide-react";
import API from "../api/api";

const AIAnalysis = () => {
  const [form, setForm] = useState({
    title:"", description:"", category:""
  });
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const analyze = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResult("");
    try {
      const res = await API.post("/ai/analyze", form);
      setResult(res.data.analysis);
    } catch (err) {
      setResult("AI service unavailable or encountered an error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ai-layout">
      <div className="card">
        <h2><BrainCircuit size={24} style={{ color: 'var(--color-teal)', verticalAlign: 'middle', marginRight: 8 }}/> Analyze Complaint</h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: '1.5rem' }}>
          Enter complaint details to get AI-powered insights, priority estimation, and automated response suggestions.
        </p>
        <form onSubmit={analyze}>
          <div className="form-group">
            <label>Title</label>
            <input placeholder="e.g. Broken street light" required onChange={(e)=>setForm({...form,title:e.target.value})}/>
          </div>
          <div className="form-group">
            <label>Category</label>
            <input placeholder="e.g. Infrastructure" required onChange={(e)=>setForm({...form,category:e.target.value})}/>
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea placeholder="Describe the issue in detail..." required onChange={(e)=>setForm({...form,description:e.target.value})}/>
          </div>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            <Sparkles size={18} /> {loading ? "Analyzing..." : "Analyze with AI"}
          </button>
        </form>
      </div>

      <div className="ai-result">
        <h2><Sparkles size={24} /> AI Insights</h2>
        {loading ? (
          <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--color-yellow)' }}>
            <BrainCircuit size={48} className="spin" style={{ animation: 'spin 2s linear infinite' }}/>
            <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
            <p style={{ marginTop: '1rem' }}>Generating analysis...</p>
          </div>
        ) : result ? (
          <p>{result}</p>
        ) : (
          <div style={{ textAlign: 'center', opacity: 0.7, padding: '3rem 0' }}>
            <BrainCircuit size={48} style={{ marginBottom: '1rem' }} />
            <p>Results will appear here once analysis is complete.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIAnalysis;
