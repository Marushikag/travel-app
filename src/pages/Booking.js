import React, { useState } from 'react';
import './Booking.css';

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    destination: '',
    date: '',
    guests: 1,
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can add submission logic (e.g., API call)
    setSubmitted(true);
  };

  return (
    <div className="booking-container">
      <h2>Book Your Travel</h2>
      {!submitted ? (
        <form onSubmit={handleSubmit} className="booking-form">
          <label>
            Full Name
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              placeholder="Your full name"
            />
          </label>
          <label>
            Email Address
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Your email"
            />
          </label>
          <label>
            Destination
            <input
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              required
              placeholder="Where do you want to go?"
            />
          </label>
          <label>
            Travel Date
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </label>
          <label>
            Number of Guests
            <input
              type="number"
              name="guests"
              value={formData.guests}
              onChange={handleChange}
              min="1"
              max="10"
              required
            />
          </label>
          <button type="submit">Book Now</button>
        </form>
      ) : (
        <div className="confirmation">
          <h3>Thank you for booking!</h3>
          <p>We have received your booking details.</p>
        </div>
      )}
    </div>
  );
};

export default Booking;
