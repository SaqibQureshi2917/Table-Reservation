import React, { useState, useEffect } from 'react';

const SearchBar = ({ onSearch }) => {
  // Aaj ki date taake past date block ki ja sake
  const today = new Date().toISOString().split("T")[0];

  const [searchData, setSearchData] = useState({
    date: today,
    time: '',
    guests: 'all'
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    const updatedData = { ...searchData, [name]: value };
    
    setSearchData(updatedData);

    // --- INSTANT FILTER FOR "ALL TABLES" ---
    // Agar user 'all' select kare, to button click ka intezar mat karo
    if (name === "guests" && value === "all") {
      onSearch(updatedData);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Baki filters (specific guests/time) ke liye button click zaroori hai
    onSearch(searchData);
    console.log("Filtering for:", searchData);
  };

  return (
    <div className="search-section">
      <div className="search-container">
        <form className="search-form" onSubmit={handleSearch}>
          
          <div className="input-group">
            <label>Select Date</label>
            <input 
              type="date" 
              name="date" 
              min={today} // Past dates block
              value={searchData.date} 
              onChange={handleChange} 
            />
          </div>

          <div className="input-group">
            <label>Select Time</label>
            <select name="time" value={searchData.time} onChange={handleChange}>
              <option value="">Any Time</option>
              {/* Restaurant Time: 10 AM to 12 AM */}
              <option value="10:00 AM">10:00 AM</option>
              <option value="12:00 PM">12:00 PM</option>
              <option value="02:00 PM">02:00 PM</option>
              <option value="04:00 PM">04:00 PM</option>
              <option value="06:00 PM">06:00 PM</option>
              <option value="08:00 PM">08:00 PM</option>
              <option value="10:00 PM">10:00 PM</option>
            </select>
          </div>

          <div className="input-group">
            <label>Guests</label>
            <select name="guests" value={searchData.guests} onChange={handleChange}>
              <option value="all">Show All Tables</option>
              <option value="1">1 Person</option>
              <option value="2">2 Persons</option>
              <option value="4">4 Persons</option>
              <option value="6">6 Persons</option>
              <option value="8">8+ Persons</option>
            </select>
          </div>

          {/* Button sirf tab kaam karega jab 'all' select na ho, user specific check chahe */}
          <button type="submit" className="search-btn">
            Check Availability
          </button>

        </form>
      </div>
    </div>
  );
};

export default SearchBar;