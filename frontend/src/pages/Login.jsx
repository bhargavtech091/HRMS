import React, { useState } from 'react';
import api from '../services/api';

export default function Login(){
  const [email,setEmail]=useState(''), [password,setPassword]=useState('');
  async function submit(e){
    e.preventDefault();
    const res = await api.post('/auth/login',{ email, password });
    localStorage.setItem('token', res.data.token);
    window.location.href = '/employees';
  }
  return (
    <form onSubmit={submit} style={{padding:20}}>
      <h2>Login</h2>
      <input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)} /><br/>
      <input placeholder='password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /><br/>
      <button>Login</button>
    </form>
  );
}
