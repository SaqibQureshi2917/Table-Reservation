import React from 'react';
import { HiOutlineSearch } from "react-icons/hi"; // Search ke liye
import { MdOutlineTouchApp } from "react-icons/md"; // Selection/Touch ke liye
import { AiOutlineCheckCircle } from "react-icons/ai"; // Confirmation ke liye

const HowItWorks = () => {
  const steps = [
  { 
    id: 1, 
    title: "Search", 
    desc: "Find your favorite table by date & time.", 
    icon: <HiOutlineSearch size={40} color="#e74c3c" /> 
  },
  { 
    id: 2, 
    title: "Select", 
    desc: "Choose the best spot that suits your mood.", 
    icon: <MdOutlineTouchApp size={40} color="#e74c3c" /> 
  },
  { 
    id: 3, 
    title: "Confirm", 
    desc: "Get instant confirmation for your booking.", 
    icon: <AiOutlineCheckCircle size={40} color="#e74c3c" /> 
  }
  ];

  return (
    <section className="steps-section">
      <h2 className="res-title">3 Easy Steps to Book</h2>
      <div className="steps-container">
        {steps.map(step => (
          <div key={step.id} className="step-card">
            <div className="step-icon">{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;