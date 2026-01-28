import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './src/components/Navbar.jsx';
import Footer from './src/components/Footer.jsx';
import Home from './src/screens/Home.jsx';
import Liked from './src/screens/Liked.jsx';
import Offers from './src/screens/Offers.jsx';
import Profile from './src/screens/Profile.jsx';
import './src/styles/App.css';

export default function App() {
  return (
    <Router>
      <div className="app">
        <Navbar />
        <div className="content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/liked" element={<Liked />} />
            <Route path="/offers" element={<Offers />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </Router>
  );
}
