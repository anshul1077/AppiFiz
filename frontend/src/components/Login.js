import React, { useState } from 'react';
import '../App.css';
import { Link } from 'react-router-dom';

const Login = () => {
  const [username, setUsername] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();

    if (username.trim() !== '') {
      localStorage.setItem('username', username);
    } else {
      alert('Please enter a username!');
      return;
    }
  };

  return (
    <main>
      <div className='welcome-heading'>Welcome To Chatify</div>
      <div className='form-container'>
        <form onSubmit={handleLogin} className='login-form'>
          <div className='input-button-wrapper'>
            <input
              type='text'
              placeholder='Enter your username'
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
            <Link to={username.trim() !== '' ? `/chat/${username}` : '/'} >
              <button className='login-link'>LOGIN</button>
            </Link>
          </div>
        </form>
      </div>
    </main>
  );
}

export default Login;
