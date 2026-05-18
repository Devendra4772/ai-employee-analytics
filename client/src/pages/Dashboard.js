import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchEmployees = async (searchQuery = '') => {
    try {
      const endpoint = searchQuery 
        ? `/employees/search?department=${searchQuery}` 
        : '/employees';
      const res = await api.get(endpoint);
      setEmployees(res.data);
      setLoading(false);
    } catch (err) {
      setError('Error fetching employees');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchEmployees(search);
  };

  const deleteEmployee = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await api.delete(`/employees/${id}`);
        setEmployees(employees.filter(emp => emp._id !== id));
      } catch (err) {
        alert('Error deleting employee');
      }
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      <div className="dashboard-header">
        <h2>Employee List</h2>
        <form onSubmit={handleSearch}>
          <input 
            type="text" 
            className="search-bar" 
            placeholder="Search by Department..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button type="submit" className="btn" style={{marginLeft: '10px'}}>Search</button>
        </form>
      </div>

      {error && <div className="alert alert-error">{error}</div>}

      <div className="grid">
        {employees.length === 0 ? (
          <p>No employees found.</p>
        ) : (
          employees.map(employee => (
            <div key={employee._id} className="card">
              <h3>{employee.name}</h3>
              <p><strong>Email:</strong> {employee.email}</p>
              <p><strong>Department:</strong> {employee.department}</p>
              <p><strong>Skills:</strong> {employee.skills.join(', ')}</p>
              <p><strong>Score:</strong> {employee.performanceScore}/100</p>
              <p><strong>Experience:</strong> {employee.experience} years</p>
              
              <div className="card-actions">
                <Link to={`/edit-employee/${employee._id}`} className="btn">Edit</Link>
                <button onClick={() => deleteEmployee(employee._id)} className="btn btn-danger">Delete</button>
                <Link to={`/recommendation/${employee._id}`} className="btn btn-success">AI Analysis</Link>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;
