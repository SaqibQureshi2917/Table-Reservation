import mongoose from "mongoose";
const tableSchema = new mongoose.Schema({
    tableNumber: { type: Number, required: true, unique: true },
    capacity: { type: Number, required: true },
    status: { type: String, default: "Available", enum: ["Available", "Reserved"] },
    location: { type: String, required: true },
    description: { type: String, required: true }, 
    image: { type: String, required: true } 
}, { timestamps: true });

export const Table = mongoose.models.Table || mongoose.model("Table", tableSchema);

