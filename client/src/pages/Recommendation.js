import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

const Recommendation = () => {
  const [employee, setEmployee] = useState(null);
  const [recommendation, setRecommendation] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { id } = useParams();

  useEffect(() => {
    const fetchEmployeeAndRecommend = async () => {
      try {
        // Fetch employee details
        const res = await api.get('/employees');
        const emp = res.data.find(e => e._id === id);
        
        if (!emp) {
          setError('Employee not found');
          setLoading(false);
          return;
        }
        setEmployee(emp);

        // Fetch recommendation
        const aiRes = await api.post('/ai/recommend', {
          name: emp.name,
          department: emp.department,
          skills: emp.skills,
          performanceScore: emp.performanceScore,
          experience: emp.experience
        });
        
        setRecommendation(aiRes.data.recommendation);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || 'Error generating recommendation');
        setLoading(false);
      }
    };

    fetchEmployeeAndRecommend();
  }, [id]);

  if (loading) return <div>Analyzing Employee Performance... Generating AI Report...</div>;

  return (
    <div>
      <div className="dashboard-header">
        <h2>AI Performance Recommendation</h2>
        <Link to="/" className="btn">Back to Dashboard</Link>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      {employee && (
        <div className="card" style={{marginBottom: '20px'}}>
          <h3>{employee.name} - Profile Summary</h3>
          <p><strong>Department:</strong> {employee.department}</p>
          <p><strong>Experience:</strong> {employee.experience} years</p>
          <p><strong>Score:</strong> {employee.performanceScore}/100</p>
        </div>
      )}

      {recommendation && (
        <div className="card" style={{background: '#f8f9fa'}}>
          <h3>AI Analysis Report</h3>
          <pre style={{whiteSpace: 'pre-wrap', fontFamily: 'inherit'}}>
            {recommendation}
          </pre>
        </div>
      )}
    </div>
  );
};

export default Recommendation;
