import { Booking } from "../models/booking.js";
import { Table } from "../models/Table.js";

// 1. CREATE: Booking + Email + Auto-Reserve Table
export const sendBooking = async (req, res) => {
    try {
        const { 
            userName, phone, email, guests, 
            date, time, tableId, reservationTime, tableName 
        } = req.body;
        if (!userName || !phone || !email || !date || !time || !tableId) {
            return res.status(400).json({ 
                success: false, 
                message: "Please provide all details, including email!" 
            });
        }

       
        const newBooking = await Booking.create({ 
            userName, phone, email, guests, date, time, tableId, reservationTime, tableName 
        });

        const table = await Table.findOne({ tableNumber: tableId });
        if (table) {
            table.status = "Reserved";
            await table.save();
        }

        res.status(201).json({ 
            success: true, 
            message: `Success! Table ${tableId} reserved for ${userName}. 🎉` 
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 2. READ: Specific User Bookings (Using the Email)
export const getMyBookings = async (req, res) => {
    try {
        const { email } = req.query; 
        if (!email) {
            return res.status(400).json({ success: false, message: "Please enter your email to find bookings!" });
        }
        
        // MongoDB mein is email se saari bookings dhoondein
        const bookings = await Booking.find({ email }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: "Error fetching your bookings." });
    }
};

// 3. READ: All Bookings (For Admin)
export const getAllBookings = async (req, res) => {
    try {
        const bookings = await Booking.find().sort({ createdAt: -1 }); 
        res.status(200).json({ success: true, bookings });
    } catch (error) {
        res.status(500).json({ success: false, message: "Database error" });
    }
};

// 4. UPDATE: User can update their details
export const updateBooking = async (req, res) => {
    try {
        const { id } = req.params;
        const { date, time, guests, reservationTime } = req.body;

        const updatedBooking = await Booking.findByIdAndUpdate(
            id, 
            { date, time, guests, reservationTime }, 
            { new: true, runValidators: true }
        );

        if (!updatedBooking) {
            return res.status(404).json({ success: false, message: "Booking not found!" });
        }

        res.status(200).json({ success: true, message: "Reservation Updated! ", updatedBooking });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 5. DELETE/RELEASE: Cancel booking and make table "Available"
export const deleteBooking = async (req, res) => {
    try {
        const { id } = req.params; 
        const booking = await Booking.findById(id);

        if (!booking) {
            return res.status(404).json({ success: false, message: "Booking not found!" });
        }

        // Find table and free it
        const table = await Table.findOne({ tableNumber: booking.tableId });
        if (table) {
            table.status = "Available";
            await table.save();
        }

        await booking.deleteOne();
        res.status(200).json({ success: true, message: "Reservation Cancelled & Table Freed! 🗑️" });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};