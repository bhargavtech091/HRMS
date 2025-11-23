import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Employees(){
  const [employees,setEmployees]=useState([]);
  useEffect(()=>{ api.get('/employees').then(r=>setEmployees(r.data)).catch(()=>{}) },[]);
  return (
    <div style={{padding:20}}>
      <h2>Employees</h2>
      <a href='/'>Logout</a>
      <ul>
        {employees.map(e=> <li key={e.id}>{e.first_name} {e.last_name} — {e.email}</li>)}
      </ul>
    </div>
  );
}
