import React, { useEffect, useState } from "react";
import axios from "axios";
import Footer from "../Components/Footer.jsx";
import { showSuccess, showError, confirmAction } from '../utils/alerts';

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [tables, setTables] = useState([]);
  const [editMode, setEditMode] = useState(false);
  const [targetId, setTargetId] = useState(null);

  const [newTable, setNewTable] = useState({
    tableNumber: "",
    capacity: "",
    location: "",
    description: "",
    image: ""
  });

  const fetchData = async () => {
    try {
      const resBookings = await axios.get("http://localhost:4000/api/v1/booking/getall");
      const resTables = await axios.get("http://localhost:4000/api/v1/table/getall");
      setBookings(resBookings.data.bookings);
      setTables(resTables.data.tables);
    } catch (error) {
      
      showError(error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmitTable = async (e) => {
    e.preventDefault();
    try {
      if (editMode) {
        await axios.put(`http://localhost:4000/api/v1/table/update/${targetId}`, newTable);
       
        showSuccess("Table details updated successfully!");
      } else {
        await axios.post("http://localhost:4000/api/v1/table/add", newTable);
        
        showSuccess("New table added to inventory!");
      }
      setNewTable({ tableNumber: "", capacity: "", location: "", description: "", image: "" });
      setEditMode(false);
      fetchData();
    } catch (error) {
    
      showError(error);
    }
  };

  const startEdit = (t) => {
    setEditMode(true);
    setTargetId(t._id);
    setNewTable({
      tableNumber: t.tableNumber,
      capacity: t.capacity,
      location: t.location,
      description: t.description || "",
      image: t.image || ""
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteTable = async (id) => {
    // Step 5: Purane confirm ko change kiya
    const isConfirmed = await confirmAction("Delete Table?", "This will remove the table permanently.");
    
    if (isConfirmed) {
      try {
        await axios.delete(`http://localhost:4000/api/v1/table/delete/${id}`);
        showSuccess("Table has been removed.");
        fetchData();
      } catch (error) {
        showError(error);
      }
    }
  };

  const handleRelease = async (id) => {
    // Step 6: Release confirm alert
    const isConfirmed = await confirmAction("Release Table?", "The booking will be deleted and table marked as free.");
    
    if (isConfirmed) {
      try {
        await axios.delete(`http://localhost:4000/api/v1/booking/delete/${id}`);
        showSuccess("Table is now available!");
        fetchData();
      } catch (error) {
        showError(error);
      }
    }
  };

  return (
    <div className="admin-main-container">
      <header className="admin-main-header">
        <h1>Restaurant Control Panel</h1>
        <p>Manage your inventory and real-time reservations.</p>
      </header>
      <div className="admin-page-wrapper">
      {/* --- Section 1: Form --- */}
      <section className="admin-section-card">
        <div className="card-header">
          <h3>{editMode ? "📝 Edit Table Details" : "➕ Add New Table"}</h3>
        </div>
        <form className="admin-form-grid" onSubmit={handleSubmitTable}>
          <div className="form-row-three">
            <div className="form-input-group">
              <label>Table Number</label>
              <input type="number" placeholder="e.g. 05" required value={newTable.tableNumber}
                onChange={(e) => setNewTable({...newTable, tableNumber: e.target.value})} />
            </div>
            <div className="form-input-group">
              <label>Capacity</label>
              <input type="number" placeholder="Persons" required value={newTable.capacity}
                onChange={(e) => setNewTable({...newTable, capacity: e.target.value})} />
            </div>
            <div className="form-input-group">
              <label>Location</label>
              <input type="text" placeholder="e.g. Garden" required value={newTable.location}
                onChange={(e) => setNewTable({...newTable, location: e.target.value})} />
            </div>
          </div>
          
          <div className="form-input-group">
            <label>Image URL</label>
            <input type="text" placeholder="Paste direct image link..." required value={newTable.image}
              onChange={(e) => setNewTable({...newTable, image: e.target.value})} />
          </div>
          
          <div className="form-input-group">
            <label>Description</label>
            <textarea placeholder="Tell us about the table vibes..." required value={newTable.description}
              onChange={(e) => setNewTable({...newTable, description: e.target.value})} />
          </div>
          
          <div className="admin-form-actions">
            <button type="submit" className="btn-primary-admin">{editMode ? "Update Table" : "Save Table"}</button>
            {editMode && <button type="button" className="btn-secondary-admin" onClick={() => {setEditMode(false); setNewTable({tableNumber:"", capacity:"", location:"", description:"", image:""})}}>Cancel</button>}
          </div>
        </form>
      </section>

      {/* --- Section 2: Tables Grid --- */}
      <section className="admin-section-card">
        <div className="card-header">
          <h3>Live Tables Inventory</h3>
        </div>
        <div className="admin-inventory-grid">
          {tables.map((t) => (
            <div key={t._id} className={`inventory-card ${t.status === "Reserved" ? "status-booked" : "status-free"}`}>
              <div className="img-container">
                <img src={t.image} alt="Table" />
                <span className={`status-badge ${t.status.toLowerCase()}`}>{t.status}</span>
              </div>
              <div className="inventory-details">
                <h4>Table {t.tableNumber} <span>({t.location})</span></h4>
                <p>{t.description}</p>
                <div className="inventory-actions">
                  <button className="btn-edit-sm" onClick={() => startEdit(t)}>Edit</button>
                  <button className="btn-del-sm" onClick={() => handleDeleteTable(t._id)}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- Section 3: Reservations Table --- */}
      <section className="admin-section-card">
        <div className="card-header">
          <h3>Active Reservations</h3>
        </div>
        <div className="admin-table-container">
          <table className="modern-admin-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Table Info</th>
                <th>Timing</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {bookings.map((b) => (
                <tr key={b._id}>
                  <td>
                    <div className="cust-cell">
                      <span className="cust-name">{b.userName}</span>
                      <span className="cust-sub">{b.email}</span>
                    </div>
                  </td>
                  <td>
                    <div className="info-cell">
                      <span>Table: {b.tableId}</span>
                      <small>{b.guests} Guests</small>
                    </div>
                  </td>
                  <td>
                    <div className="info-cell">
                      <span>{b.date} | {b.time}</span>
                      <small>Stay: {b.reservationTime}</small>
                    </div>
                  </td>
                  <td>
                    <button className="btn-release-table" onClick={() => handleRelease(b._id)}>
                      Release
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {bookings.length === 0 && <div className="no-data">No active reservations right now.</div>}
        </div>
      </section>
    </div>
        <Footer />
    </div>
  );
};

export default AdminDashboard;