import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
    userName: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    guests: { type: Number, required: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    tableId: { type: Number},
    tableName: { type: String },
    reservationTime: { type: String }, 
    status: { type: String, default: "Confirmed" }
}, { timestamps: true });

export const Booking = mongoose.model("Booking", bookingSchema, "reservations");