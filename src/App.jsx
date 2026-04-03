import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import UserList from './components/UserList';
import ChatWindow from './components/ChatWindow';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('currentUser');
    if (storedUser) {
      setCurrentUser(storedUser);
    }
  }, []);

  const handleLogin = (username) => {
    setCurrentUser(username);
    localStorage.setItem('currentUser', username);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setSelectedUser(null);
    localStorage.removeItem('currentUser');
  };

  const handleSelectUser = (user) => {
    setSelectedUser(user);
  };

  const handleBackToUserList = () => {
    setSelectedUser(null);
  };

  return (
    <div className="App">
      {!currentUser ? (
        <Login onLogin={handleLogin} />
      ) : !selectedUser ? (
        <UserList 
          currentUser={currentUser} 
          onSelectUser={handleSelectUser}
          onLogout={handleLogout}
        />
      ) : (
        <ChatWindow 
          currentUser={currentUser}
          selectedUser={selectedUser}
          onBack={handleBackToUserList}
          onLogout={handleLogout}
        />
      )}
    </div>
  );
}

export default App;
