import React, { useState } from 'react';
import axios from 'axios';
// Hamare professional alerts import karein
import { showSuccess, showError } from '../utils/alerts';
import Swal from 'sweetalert2'; // Direct use for small warnings

const BookingModal = ({ table, onClose }) => {
  const [showTerms, setShowTerms] = useState(false);
  const today = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    userName: '',
    phone: '',
    email: '',
    guests: table.capacity,
    date: today,
    time: '',
    reservationTime: '',
    tableId: table.tableNumber, 
    agreed: false
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // TIME VALIDATION (Professional Alert)
    const hours = parseInt(formData.time.split(":")[0]);
    if (hours < 10) {
      Swal.fire({
        icon: 'info',
        title: 'Restaurant Closed',
        text: 'We are closed before 10:00 AM. Please schedule your visit during our operational hours (10:00 AM - 12:00 AM). Thank you!',
        confirmButtonColor: '#e74c3c'
      });
      return;
    }

    // TERMS CHECK
    if (!formData.agreed) {
      Swal.fire({
        icon: 'warning',
        title: 'Terms & Conditions',
        text: 'Please review and agree to our Terms & Conditions to proceed with your booking.',
        confirmButtonColor: '#e74c3c'
      });
      return;
    }

    try {
      const response = await axios.post("http://localhost:4000/api/v1/booking/send", formData);
      
      if (response.data.success) {
        //SUCCESS MESSAGE
        showSuccess(`Success!  Table ${formData.tableId} reserved for you.`);
        onClose(); 
      }
    } catch (error) {
      // Server or Validation error
      showError(error);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="close-btn" onClick={onClose}>&times;</button>
        <h2>Confirm Booking</h2>
        <hr />
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Table Number / ID</label>
            <input 
              type="text" 
              readOnly 
              value={formData.tableId} 
              style={{ background: '#eee', cursor: 'not-allowed' }} 
            />
          </div>

          <div className="form-group">
            <label>Your Name</label>
            <input type="text" required value={formData.userName}
              onChange={(e) => setFormData({...formData, userName: e.target.value})} />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" required value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Number of Persons</label>
              <input type="number" required value={formData.guests} min="1" max={table.capacity}
                onChange={(e) => setFormData({...formData, guests: e.target.value})} />
            </div>
          </div>

          <div className="form-group">
            <label>Phone Number</label>
            <input type="tel" required value={formData.phone}
              onChange={(e) => setFormData({...formData, phone: e.target.value})} />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Date</label>
              <input type="date" required min={today} value={formData.date}
                onChange={(e) => setFormData({...formData, date: e.target.value})} />
            </div>
            <div className="form-group">
              <label>Time (10 AM - 12 AM)</label>
              <input type="time" required value={formData.time}
                onChange={(e) => setFormData({...formData, time: e.target.value})} />
            </div>
          </div>

          <div className="form-group">
            <label>Reservation Stay (e.g. 2 Hours)</label>
            <input type="text" required value={formData.reservationTime}
              onChange={(e) => setFormData({...formData, reservationTime: e.target.value})} />
          </div>

          <div style={{ margin: '15px 0', fontSize: '14px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}>
              <input type="checkbox" checked={formData.agreed}
                onChange={(e) => setFormData({...formData, agreed: e.target.checked})} />
              <span onClick={() => setShowTerms(!showTerms)} style={{ color: '#e74c3c', textDecoration: 'underline' }}>
                I agree to Terms & Conditions
              </span>
            </label>
            
            {showTerms && (
              <div className="terms-box" style={{ marginTop: '10px', padding: '10px', background: '#fff3f3', borderLeft: '4px solid #e74c3c' }}>
                <p style={{ margin: 0, color: '#333', fontSize: '12px' }}>
                  <strong>Policy:</strong> If you are more than 20 minutes late, your reservation will be cancelled.
                </p>
              </div>
            )}
          </div>

          <button type="submit" className="confirm-btn">Confirm Reservation</button>
        </form>
      </div>
    </div>
  );
};

export default BookingModal;