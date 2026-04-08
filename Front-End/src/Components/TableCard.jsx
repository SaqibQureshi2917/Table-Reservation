import React from 'react';

const TableCard = ({ table }) => {
  const isReserved = table.status === "Reserved";

  return (
    <div className={`res-card ${isReserved ? "card-reserved" : ""}`}>
      <div className="res-card-img">
        <img src={table.image || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400"} alt={table.tableNumber} />
        <span className={`res-badge ${table.status.toLowerCase()}`}>
          {table.status}
        </span>
      </div>
      
      <div className="res-card-content">
        <div className="res-card-header">
           <h3>Table {table.tableNumber}</h3>
           <span className="res-location">📍 {table.location}</span>
        </div>

        {/* --- Naya Description Field --- */}
        <p className="res-description">
          {table.description || "Beautifully arranged table with a premium dining view."}
        </p>

        <div className="res-details">
           <p className="res-capacity">Capacity: <strong>{table.capacity} Persons</strong></p>
        </div>

        <button 
          className="res-book-btn" 
          disabled={isReserved}
        >
          {isReserved ? "Fully Booked" : "Book Now"}
        </button>
      </div>
    </div>
  );
};

export default TableCard;