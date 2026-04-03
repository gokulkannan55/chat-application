import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Login.css';

const API_URL = 'http://localhost:5000';

function Login({ onLogin }) {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState('');
  const [customName, setCustomName] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await axios.get(`${API_URL}/users`);
      setUsers(response.data);
      setLoading(false);
    } catch (err) {
      setError('Failed to load users. Make sure JSON Server is running on port 5000.');
      setLoading(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    const username = selectedUser === 'custom' ? customName.trim() : selectedUser;
    
    if (!username) {
      setError('Please enter a username');
      return;
    }

    if (selectedUser === 'custom' && customName.trim()) {
      try {
        const existingUser = users.find(u => u.name.toLowerCase() === customName.trim().toLowerCase());
        if (!existingUser) {
          await axios.post(`${API_URL}/users`, {
            name: customName.trim()
          });
        }
      } catch (err) {
        console.error('Error adding user:', err);
      }
    }

    onLogin(username);
  };

  if (loading) {
    return (
      <div className="login-container">
        <div className="login-card">
          <div className="spinner-border text-light" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="login-header">
          <div className="logo-container">
            <div className="logo-icon">💬</div>
            <h1 className="logo-text">ChatFlow</h1>
          </div>
          <p className="login-subtitle">Connect instantly with friends</p>
        </div>

        <form onSubmit={handleLogin} className="login-form">
          {error && (
            <div className="alert alert-danger custom-alert" role="alert">
              {error}
            </div>
          )}

          <div className="form-group mb-4">
            <label className="form-label">Choose your profile</label>
            <div className="user-selection">
              {users.map(user => (
                <div 
                  key={user.id}
                  className={`user-option ${selectedUser === user.name ? 'selected' : ''}`}
                  onClick={() => {
                    setSelectedUser(user.name);
                    setError('');
                  }}
                >
                  <div className="user-avatar">{user.name.charAt(0).toUpperCase()}</div>
                  <div className="user-name">{user.name}</div>
                </div>
              ))}
              <div 
                className={`user-option ${selectedUser === 'custom' ? 'selected' : ''}`}
                onClick={() => {
                  setSelectedUser('custom');
                  setError('');
                }}
              >
                <div className="user-avatar">+</div>
                <div className="user-name">Custom</div>
              </div>
            </div>
          </div>

          {selectedUser === 'custom' && (
            <div className="form-group mb-4 fade-in">
              <input
                type="text"
                className="form-control custom-input"
                placeholder="Enter your name"
                value={customName}
                onChange={(e) => {
                  setCustomName(e.target.value);
                  setError('');
                }}
                autoFocus
              />
            </div>
          )}

          <button 
            type="submit" 
            className="btn login-btn w-100"
            disabled={!selectedUser || (selectedUser === 'custom' && !customName.trim())}
          >
            <span>Start Chatting</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </form>

        <div className="login-footer">
          <p>Real-time messaging powered by JSON Server</p>
        </div>
      </div>
    </div>
  );
}

export default Login;
