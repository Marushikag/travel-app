import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <h1>Welcome to Travel Explorer</h1>
      <Link to="/destinations">
        <button>View Destinations</button>
      </Link>
    </div>
  );
};

export default Home;
