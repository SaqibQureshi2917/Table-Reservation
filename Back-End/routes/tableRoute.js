import express from "express";
import { 
    addTable, 
    getAllTables, 
    removeTable, 
    updateTable 
} from "../controller/tableController.js";

const router = express.Router();

// 1. Adding new Table (POST)
router.post("/add", addTable);

// 2. Reading All tables (GET)
router.get("/getall", getAllTables);

// 3. For updation the details (PUT) 
// Address: http://localhost:4000/api/v1/table/update/:id
router.put("/update/:id", updateTable);

// 4. for TAble deletion (DELETE)
router.delete("/delete/:id", removeTable);

export default router;