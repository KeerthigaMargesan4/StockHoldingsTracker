import React, { useState } from 'react';
import api from "./api";
import { useNavigate } from 'react-router-dom';
import './login.css';

export default function Signup() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignup = async () => {
	if (!username || !password) {
      return alert('Username and password required');
    }

    try {
	  api.post("/auth/signup", { username, password },
		{ headers: { "Content-Type": "application/json" }})
		.then(res => console.log(res.data))
		.catch(err => console.error(err));

      alert('User created. Please login.');
      navigate('/');
    } catch (err) {
      alert('Error creating user.');
    }
  };
  
  const returnLogin = async () => {
	  navigate('/');
  };
  
  return (
   <div className="card">
      <h2><center>📝 Register</center></h2>
      <input placeholder="Username" value={username} onChange={e => setUsername(e.target.value)} />
      <input placeholder="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <center><button class="primary"  onClick={handleSignup}>Register</button>
	  	<p class="link" onClick={returnLogin}>Back to login</p></center>
    </div>
  );
}
