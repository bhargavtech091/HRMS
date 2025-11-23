import React, { useEffect, useState } from 'react';
import api from '../services/api';

export default function Teams(){
  const [teams,setTeams]=useState([]);
  useEffect(()=>{ api.get('/teams').then(r=>setTeams(r.data)).catch(()=>{}) },[]);
  return (
    <div style={{padding:20}}>
      <h2>Teams</h2>
      <ul>
        {teams.map(t=> <li key={t.id}>{t.name} — {t.description}</li>)}
      </ul>
    </div>
  );
}
