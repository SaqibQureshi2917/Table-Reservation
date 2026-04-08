import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TableCard from './TableCard.jsx';
import BookingModal from './BookingModal.jsx';

const TablesGrid = ({ searchCriteria }) => {
  const [selectedTable, setSelectedTable] = useState(null);
  const [tables, setTables] = useState([]); 
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getTablesFromDB = async () => {
      try {
        const { data } = await axios.get("http://localhost:4000/api/v1/table/getall");
        setTables(data.tables);
        setLoading(false);
      } catch (error) {
        console.error("Tables fetch karne mein masla:", error);
        setLoading(false);
      }
    };
    getTablesFromDB();
  }, []);

  // --- STRICT FILTERING LOGIC ---
  const filteredTables = tables.filter(table => {
    // Agar searchCriteria available nahi hai, ya guests empty/all hain, toh sab dikhao
    if (!searchCriteria || !searchCriteria.guests || searchCriteria.guests === 'all' || searchCriteria.guests === '') {
      return true;
    }
    
    const userGuests = parseInt(searchCriteria.guests);
    // Agar parsing fail ho jaye (NaN), tab bhi sab dikhao
    if (isNaN(userGuests)) return true;

    return table.capacity >= userGuests;
  });

  if (loading) return <p style={{textAlign: 'center', padding: '50px'}}>Loading Restaurant Tables...</p>;

  // --- FIXED HEADING LOGIC ---
  const getHeading = () => {
    // Check karein ke kya waqayi koi valid number select hua hai
    const guestCount = parseInt(searchCriteria?.guests);
    
    if (!searchCriteria?.guests || searchCriteria.guests === 'all' || isNaN(guestCount)) {
      return "Explore Our Tables";
    }
    
    return `Available Tables for ${searchCriteria.guests} Persons`;
  };

  return (
    <section id='tables-section' className="res-grid-section">
      <h2 className="res-title">{getHeading()}</h2>
      
      <div className="res-container">
        {filteredTables.length > 0 ? (
          filteredTables.map(table => (
            <div key={table._id} onClick={() => setSelectedTable(table)} style={{ cursor: 'pointer' }}>
               <TableCard table={table} />
            </div>
          ))
        ) : (
          <div className="no-results-container" style={{textAlign: 'center', width: '100%', padding: '20px'}}>
             <p className="no-results">Sorry! No tables available for this group size at the moment.</p>
          </div>
        )}
      </div>

      {selectedTable && (
        <BookingModal 
          table={selectedTable} 
          onClose={() => setSelectedTable(null)} 
        />
      )}
    </section>
  );
};

export default TablesGrid;