import React, { useState } from 'react';
import axios from 'axios';
import { Mail, Lock, User, BookOpen, ArrowLeft } from 'lucide-react';
import '../styles/Register.css';

const Register = ({ onRegisterSuccess, onBackToLogin }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [semester, setSemester] = useState('6');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
   // Mock registration - skip backend
    const mockUser = {
      id: 'user-' + Date.now(),
      name,
      email
    };

    const mockToken = 'mock-token-' + Date.now();
    localStorage.setItem('token', mockToken);
    localStorage.setItem('userId', mockUser.id);
    localStorage.setItem('userName', mockUser.name);

    onRegisterSuccess(mockUser);
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <button className="back-button" onClick={onBackToLogin}>
          <ArrowLeft size={20} />
          Back to Login
        </button>

        <div className="register-header">
          <BookOpen size={32} />
          <h1>Create Account</h1>
          <p>Join Study Planner AI</p>
        </div>

        <form onSubmit={handleSubmit} className="register-form">
          <div className="form-group">
            <label>Full Name</label>
            <div className="input-wrapper">
              <User size={20} />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Email Address</label>
            <div className="input-wrapper">
              <Mail size={20} />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Password</label>
            <div className="input-wrapper">
              <Lock size={20} />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Create a password"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label>Semester</label>
            <select value={semester} onChange={(e) => setSemester(e.target.value)} className="semester-select">
              <option value="1">1st Semester</option>
              <option value="2">2nd Semester</option>
              <option value="3">3rd Semester</option>
              <option value="4">4th Semester</option>
              <option value="5">5th Semester</option>
              <option value="6">6th Semester</option>
              <option value="7">7th Semester</option>
              <option value="8">8th Semester</option>
            </select>
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" disabled={loading} className="register-button">
            {loading ? 'Creating Account...' : 'Create Account'}
          </button>
        </form>

        <div className="register-footer">
          <p>Already have an account? <a href="#login" onClick={onBackToLogin}>Login here</a></p>
        </div>
      </div>
    </div>
  );
};

export default Register;