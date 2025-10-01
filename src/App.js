import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Home from './pages/Home';
import Destinations from './pages/Destinations';
import DestinationDetails from './pages/DestinationDetails';
import Booking from './pages/Booking';
import Navbar from './components/Navbar';

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
          <Route path="/booking" element={<Booking />} />
        <Route path="/destinations/:id" element={<DestinationDetails />} />
      </Routes>
    </Router>
  );
}

export default App;
