import { Table } from "../models/Table.js";

// 1. CREATE: New Table and Add Table
export const addTable = async (req, res) => {
    try {
        const { tableNumber, capacity, location, description, image } = req.body;

        if (!tableNumber || !capacity || !location || !description || !image) {
            return res.status(400).json({ 
                success: false, 
                message: "Please provide all details including Image and Description!" 
            });
        }

        const table = await Table.create({ 
            tableNumber, 
            capacity, 
            location, 
            description, 
            image 
        });

        res.status(201).json({
            success: true,
            message: "Table Added Successfully!",
            table
        });
    } catch (error) {

        if (error.code === 11000) {
            return res.status(400).json({ success: false, message: "Table Number already exists!" });
        }
        res.status(500).json({ success: false, message: error.message });
    }
};

// 2. READ: All TAbles
export const getAllTables = async (req, res) => {
    try {
        const tables = await Table.find().sort({ tableNumber: 1 });
        res.status(200).json({ success: true, tables });
    } catch (error) {
        res.status(500).json({ success: false, message: "Tables nahi mil saki" });
    }
};

// 3. UPDATE: Update Table Details
export const updateTable = async (req, res) => {
    try {
        const { id } = req.params; // Search with id
        
        const updatedTable = await Table.findByIdAndUpdate(
            id, 
            req.body, 
            { new: true, runValidators: true } 
        );

        if (!updatedTable) {
            return res.status(404).json({ success: false, message: "Table not found!" });
        }

        res.status(200).json({
            success: true,
            message: "Table Updated Successfully! ",
            updatedTable
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// 4. DELETE: Removing Table
export const removeTable = async (req, res) => {
    try {
        const { id } = req.params;
        await Table.findByIdAndDelete(id);
        res.status(200).json({ success: true, message: "Table Removed! " });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};