import React from 'react';


const Navbar = ({ onLoginClick, onRegisterClick }) => {
  return (
    <nav className="navbar">
      <div className="logo">FITZO</div>
      <div className="nav-btns">
        <button onClick={onLoginClick}>Login</button>
        <button onClick={onRegisterClick}>Register</button>
      </div>
    </nav>
  );
};

export default Navbar;