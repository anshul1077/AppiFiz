import React from 'react'
import { Link } from 'react-router-dom';
import '../App.css';

const Header = ({ showLogout }) => {
  return (
    <div className='head'>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        <img className='icon' src='../logo.png' alt="Chatify Logo" />
        <h1>Chatify</h1>
      </div>
      {showLogout && (
        <Link to="/" className="logout-btn">
          Logout
        </Link>
      )}
    </div>  
  )
}

export default Header