import React, { useState } from "react";
import axios from "axios";
import { showSuccess, showError, confirmAction } from '../utils/alerts';
import { useNavigate } from "react-router-dom";
import Footer from "../Components/Footer.jsx";

const UserDashboard = () => {
  const [email, setEmail] = useState("");
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const [isEditing, setIsEditing] = useState(false);
  const [currentBooking, setCurrentBooking] = useState(null);
  const [editData, setEditData] = useState({ date: "", time: "", guests: "", reservationTime: "" });

  const handleFindBookings = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axios.get(`http://localhost:4000/api/v1/booking/my-bookings?email=${email}`);
      setBookings(data.bookings);
      if (data.bookings.length === 0) {
       
        showError({ response: { data: { message: "No bookings found for this email." } } });
      } else {
        showSuccess("Reservations fetched!");
      }
    } catch (error) {
      showError(error);
    } finally {
      setLoading(false);
    }
  };

  const openEditModal = (booking) => {
    setCurrentBooking(booking);
    setEditData({
      date: booking.date,
      time: booking.time,
      guests: booking.guests,
      reservationTime: booking.reservationTime
    });
    setIsEditing(true);
  };

  const handleUpdateSave = async (e) => {
    e.preventDefault();
    try {
      await axios.put(`http://localhost:4000/api/v1/booking/update/${currentBooking._id}`, editData);
      setBookings(bookings.map(b => b._id === currentBooking._id ? { ...b, ...editData } : b));
      
    
      showSuccess("Reservation updated successfully!");
      setIsEditing(false);
    } catch (error) {
      showError(error);
    }
  };

  const handleCancel = async (id) => {

    const isConfirmed = await confirmAction(
      "Cancel Reservation?", 
      "Are you sure you want to cancel this booking?"
    );

    if (isConfirmed) {
      try {
        await axios.delete(`http://localhost:4000/api/v1/booking/delete/${id}`);
        showSuccess("Reservation cancelled.");
        setBookings(bookings.filter((b) => b._id !== id));
      } catch (error) {
        showError(error);
      }
    }
  };

  return (
    <div className="container-main">
      <div className="dashboard-header">
        <h1>My Reservations</h1>
        <p>Manage your bookings and check their current status.</p>
      </div>
    <div className="user-dashboard-container">
      {/* Top Navigation */} 
      <div className="dashboard-nav-top">
        <button onClick={() => navigate("/")} className="btn-back-home">
          ← Back to Home
        </button>
        {bookings.length > 0 && (
          <button onClick={() => navigate("/")} className="btn-book-more">
            Book Another Table
          </button>
        )}
      </div>

      {/* Search Card */}
      <div className="search-box-card">
        <form onSubmit={handleFindBookings}>
          <input
            type="email"
            placeholder="Enter your registered email..."
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" className="btn-book-now-main" disabled={loading}>
            {loading ? "Searching..." : "Search Bookings"}
          </button>
        </form>
      </div>

      {/* Edit Modal */}
      {isEditing && (
        <div className="edit-modal-overlay">
          <div className="edit-modal-content">
            <h3>Update Reservation</h3>
            <form onSubmit={handleUpdateSave}>
              <div className="form-group">
                <label>Date</label>
                <input type="date" value={editData.date} onChange={(e) => setEditData({...editData, date: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Time</label>
                <input type="time" value={editData.time} onChange={(e) => setEditData({...editData, time: e.target.value})} />
              </div>
              <div className="form-group">
                <label>Guests</label>
                <input type="number" value={editData.guests} onChange={(e) => setEditData({...editData, guests: e.target.value})} />
              </div>
              <div className="modal-actions">
                <button type="submit" className="btn-save">Save Changes</button>
                <button type="button" onClick={() => setIsEditing(false)} className="btn-close">Cancel</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Results Section */}
      <div className="bookings-results">
        {bookings.length > 0 ? (
          bookings.map((b) => (
            <div key={b._id} className="res-item-card">
              <div className="res-info">
                <h3>Table {b.tableId} - {b.tableName || "Premium Spot"}</h3>
                <div className="info-grid">
                  <span><strong>Date:</strong> {b.date}</span>
                  <span><strong>Time:</strong> {b.time}</span>
                  <span><strong>Guests:</strong> {b.guests}</span>
                  <span><strong>Stay:</strong> {b.reservationTime}</span>
                </div>
                <p className="status-tag">Status: <span>Confirmed</span></p>
              </div>
              <div className="res-actions">
                <button className="btn-edit" onClick={() => openEditModal(b)}>
                  Edit Details
                </button>
                <button className="btn-cancel" onClick={() => handleCancel(b._id)}>
                  Cancel Booking
                </button>
              </div>
            </div>
          ))
        ) : (
          !loading && (
            <div className="empty-state">
              <p>No active reservations found.</p>
              <button onClick={() => navigate("/")} className="btn-book-now-main">
                Book a Table Now
              </button>
            </div>
          )
        )}
      </div>
    </div>
    <Footer/>
    </div>
  );
};

export default UserDashboard;