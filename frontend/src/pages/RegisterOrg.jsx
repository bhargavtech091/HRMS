import React, { useState } from 'react';
import api from '../services/api';

export default function RegisterOrg(){
  const [orgName,setOrgName]=useState(''), [adminName,setAdminName]=useState(''), [email,setEmail]=useState(''), [password,setPassword]=useState('');
  async function submit(e){
    e.preventDefault();
    const res = await api.post('/auth/register',{ orgName, adminName, email, password });
    localStorage.setItem('token', res.data.token);
    window.location.href = '/employees';
  }
  return (
    <form onSubmit={submit} style={{padding:20}}>
      <h2>Register Organisation</h2>
      <input placeholder='Organisation' value={orgName} onChange={e=>setOrgName(e.target.value)} /><br/>
      <input placeholder='Admin name' value={adminName} onChange={e=>setAdminName(e.target.value)} /><br/>
      <input placeholder='email' value={email} onChange={e=>setEmail(e.target.value)} /><br/>
      <input placeholder='password' type='password' value={password} onChange={e=>setPassword(e.target.value)} /><br/>
      <button>Register</button>
    </form>
  );
}
