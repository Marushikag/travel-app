import React from 'react';
import { Link } from 'react-router-dom';
import destinations from '../data/destinations';
import './Destinations.css';

const Destinations = () => {
  return (
    <div className="destinations-page">
      <h2>Popular Destinations</h2>
      <div className="dest-grid">
        {destinations.map(dest => (
          <Link to={`/destinations/${dest.id}`} key={dest.id} className="dest-card">
            <img src={dest.image} alt={dest.name} />
            <h3>{dest.name}</h3>
            <p>{dest.country}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Destinations;
