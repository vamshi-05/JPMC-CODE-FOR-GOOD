import React from 'react';
import Navbar from './components/Navbar';
import { Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import DashboardPage from './pages/DashboardPage';
import IssuesPage from './pages/IssuesPage';
import HistoryPage from './pages/HistoryPage';
import EventPage from './pages/EventPage';
import { AuthProvider } from './context/AuthContext';
import AddIssue from './pages/AddIssue';

const App = () => {
  return (
    <AuthProvider>
      <div className="mx-4 sm:mx-[10%]">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<Register />} />
          <Route path="/login" element={<Login />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/issues" element={<IssuesPage />} />
          <Route path="/addissue" element={<AddIssue />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/events/:id" element={<EventPage />} />
        </Routes>
      </div>
    </AuthProvider>
  );
};

export default App;
