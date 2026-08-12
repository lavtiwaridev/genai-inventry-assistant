import React, { useState } from 'react';
import { Hexagon, ArrowLeft } from 'lucide-react';
import './Login.css';

const Login = ({ onLogin, onBack }) => {
  const [userId, setUserId] = useState('lav');
  const [password, setPassword] = useState('password123');

  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const response = await fetch('http://localhost:3001/api/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, password })
      });
      const data = await response.json();
      
      if (!response.ok) {
        setError(data.error || 'Login failed');
        return;
      }
      
      // Pass the user and token to App
      onLogin(data.user, data.token);
    } catch {
      setError('Network error. Is the server running?');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        {onBack && (
          <button type="button" className="btn-login-back" onClick={onBack} aria-label="Go back">
            <ArrowLeft size={20} /> Back
          </button>
        )}
        <div className="login-header">
          <Hexagon size={48} color="#3b82f6" />
          <h1 className="login-title">Welcome Back</h1>
          <p className="login-subtitle">
            Sign in to Gen AI Inventory Assistant
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="userId">User ID</label>
            <input 
              type="text" 
              id="userId"
              className="input-field" 
              placeholder="lav" 
              value={userId}
              onChange={(e) => setUserId(e.target.value)}
              required
            />
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input 
              type="password" 
              id="password"
              className="input-field" 
              placeholder="••••••••" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          
          {error && <div className="login-error">{error}</div>}
          
          <button type="submit" className="btn btn-primary login-submit-btn">
            Sign In
          </button>
        </form>
      </div>

    </div>
  );
};

export default Login;
