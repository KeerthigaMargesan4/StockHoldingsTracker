import React, { useState } from 'react';
import axios from "axios";
import { useNavigate, Link } from 'react-router-dom';
import './login.css';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();
  const handleLogin = async () => {
    if (!username || !password) {
      return alert('Username and password required');
    }
    try {
      const res = await axios.post('http://localhost:5000/auth/login',
		 { username, password },
		 { headers: { "Content-Type": "application/json" }}
	  );
      localStorage.setItem('token', res.data.access_token);
      navigate('/dashboard');
    } catch (err) {
      alert('Invalid credentials');
    }
  };
  return (
	<div className="card">
		<h2><center>🔐 Login</center></h2>
		<center><p id="loginMsg"></p></center>
		<input 
			type="text" 
			placeholder="Username" 
			value={username} 
			onChange={e => setUsername(e.target.value)}
		  />
		  <input 
			type="password" 
			placeholder="Password" 
			value={password} 
			onChange={e => setPassword(e.target.value)}
		  />
		<center><button className="primary" onClick={handleLogin}>Login</button>
		<p><Link to="/signup">Create account</Link></p></center>
  </div>
  );
}
