import React from 'react';
import { useParams } from 'react-router-dom';
import destinations from '../data/destinations';
import './DestinationDetails.css';

const DestinationDetails = () => {
  const { id } = useParams();
  const destination = destinations.find(dest => dest.id.toString() === id);

  if (!destination) {
    return <h2>Destination not found.</h2>;
  }

  return (
    <div className="details-page">
      <h2>{destination.name}</h2>
      <img src={destination.image} alt={destination.name} />
      <p><strong>Country:</strong> {destination.country}</p>
      <p>{destination.description}</p>
    </div>
  );
};

export default DestinationDetails;
