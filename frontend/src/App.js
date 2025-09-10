import React, { useState } from 'react';
import './App.css';

function App() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSignup = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      // First, check if user already exists
      const checkResponse = await fetch(`http://localhost:5000/api/check-user/${username}`);
      
      if (checkResponse.status === 403) {
        setMessage('User already exists! Please choose a different username.');
        setIsLoading(false);
        return;
      }

      // If user doesn't exist, create new user
      const createResponse = await fetch('http://localhost:5000/api/create-user', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: username,
          password: password,
        }),
      });

      if (createResponse.ok) {
        setMessage('User created successfully! 🎉');
        setUsername('');
        setPassword('');
      } else {
        setMessage('Error creating user. Please try again.');
      }
    } catch (error) {
      setMessage('Error connecting to server. Make sure your backend is running.');
      console.error('Error:', error);
    }

    setIsLoading(false);
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>User Registration App</h1>
        
        <form onSubmit={handleSignup} className="signup-form">
          <div className="form-group">
            <label htmlFor="username">Username:</label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              placeholder="Enter your username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password:</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="Enter your password"
            />
          </div>

          <button 
            type="submit" 
            disabled={isLoading || !username || !password}
            className="signup-button"
          >
            {isLoading ? 'Creating User...' : 'Sign Up'}
          </button>
        </form>

        {message && (
          <div className={`message ${message.includes('Error') || message.includes('exists') ? 'error' : 'success'}`}>
            {message}
          </div>
        )}
      </header>
    </div>
  );
}

export default App;