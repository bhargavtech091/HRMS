import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import RegisterOrg from './pages/RegisterOrg';
import Employees from './pages/Employees';
import Teams from './pages/Teams';

export default function App(){
  return (
    <BrowserRouter>
      <nav style={{padding:10}}>
        <Link to='/'>Home</Link> | <Link to='/employees'>Employees</Link> | <Link to='/teams'>Teams</Link>
      </nav>
      <Routes>
        <Route path='/' element={<Login/>} />
        <Route path='/register' element={<RegisterOrg/>} />
        <Route path='/employees' element={<Employees/>} />
        <Route path='/teams' element={<Teams/>} />
      </Routes>
    </BrowserRouter>
  );
}
