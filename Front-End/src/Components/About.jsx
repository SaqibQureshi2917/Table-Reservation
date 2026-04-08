import React from "react";
import { NavHashLink as HashLink } from 'react-router-hash-link'; 

const About = () => {
  return (
    <section id="about-section" className="about-section">
      <div className="about-container">
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Our Restaurant" />
        </div>
        <div className="about-content">
          <span className="subtitle">ABOUT US</span>
          <h2>Experience the Art of Fine Dining & Easy Booking</h2>
          <p>
            Welcome to <strong>RESERVE EASE</strong>, where passion for food meets 
            seamless technology. We believe that enjoying a meal should be stress-free, 
            starting from the moment you pick your favorite spot.
          </p>
          <p>
            Whether it's a romantic window seat or a large family terrace table, 
            our real-time booking system ensures your spot is waiting for you. 
            No more waiting lines, just pure dining pleasure.
          </p>
          <div className="about-stats">
            <div className="stat-item">
              <h3>15+</h3>
              <p>Premium Tables</p>
            </div>
            <div className="stat-item">
              <h3>5k+</h3>
              <p>Happy Guests</p>
            </div>
          </div>
          <HashLink to="/#tables-section" className="explore-btn">Explore Tables</HashLink>
        </div>
      </div>
    </section>
  );
};

export default About;