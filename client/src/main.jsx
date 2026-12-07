import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import { Dashboard, Interview, Leaderboard, Placements, Profile, TestTaking, Tests } from './pages/Pages';
import { Login, Register } from './pages/Auth';
import NotFound from './pages/NotFound';
import './styles.css';

function App(){return <AuthProvider><BrowserRouter><Routes><Route path="/login" element={<Login/>}/><Route path="/register" element={<Register/>}/><Route element={<ProtectedRoute/>}><Route element={<Layout/>}><Route index element={<Dashboard/>}/><Route path="tests" element={<Tests/>}/><Route path="tests/:id" element={<TestTaking/>}/><Route path="interview" element={<Interview/>}/><Route path="placements" element={<Placements/>}/><Route path="leaderboard" element={<Leaderboard/>}/><Route path="profile" element={<Profile/>}/></Route></Route><Route path="*" element={<NotFound/>}/></Routes></BrowserRouter></AuthProvider>}

ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
