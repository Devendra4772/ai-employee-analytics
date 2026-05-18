import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../services/api';

const EmployeeForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    skills: '',
    performanceScore: '',
    experience: ''
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { id } = useParams();

  const isEditMode = !!id;

  useEffect(() => {
    if (isEditMode) {
      const fetchEmployee = async () => {
        try {
          // fetch employees and find the one to edit
          const res = await api.get('/employees');
          const emp = res.data.find(e => e._id === id);
          if (emp) {
            setFormData({
              name: emp.name,
              email: emp.email,
              department: emp.department,
              skills: emp.skills.join(', '),
              performanceScore: emp.performanceScore,
              experience: emp.experience
            });
          }
        } catch (err) {
          setError('Error fetching employee data');
        }
      };
      fetchEmployee();
    }
  }, [id, isEditMode]);

  const { name, email, department, skills, performanceScore, experience } = formData;

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    
    const employeeData = {
      ...formData,
      skills: skills.split(',').map(skill => skill.trim()),
      performanceScore: Number(performanceScore),
      experience: Number(experience)
    };

    try {
      if (isEditMode) {
        await api.put(`/employees/${id}`, employeeData);
      } else {
        await api.post('/employees', employeeData);
      }
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Error saving employee');
    }
  };

  return (
    <div className="form-container">
      <h2>{isEditMode ? 'Edit Employee' : 'Add Employee'}</h2>
      {error && <div className="alert alert-error">{error}</div>}
      <form onSubmit={onSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input type="text" name="name" value={name} onChange={onChange} required />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" name="email" value={email} onChange={onChange} required />
        </div>
        <div className="form-group">
          <label>Department</label>
          <input type="text" name="department" value={department} onChange={onChange} required />
        </div>
        <div className="form-group">
          <label>Skills (comma separated)</label>
          <input type="text" name="skills" value={skills} onChange={onChange} required placeholder="React, Node, MongoDB" />
        </div>
        <div className="form-group">
          <label>Performance Score (0-100)</label>
          <input type="number" name="performanceScore" value={performanceScore} onChange={onChange} min="0" max="100" required />
        </div>
        <div className="form-group">
          <label>Experience (Years)</label>
          <input type="number" name="experience" value={experience} onChange={onChange} min="0" required />
        </div>
        <button type="submit" className="btn" style={{width: '100%'}}>
          {isEditMode ? 'Update Employee' : 'Add Employee'}
        </button>
      </form>
    </div>
  );
};

export default EmployeeForm;
