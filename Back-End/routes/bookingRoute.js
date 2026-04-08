import express from "express";
import { 
    sendBooking, 
    getAllBookings, 
    deleteBooking, 
    getMyBookings, 
    updateBooking 
} from "../controller/bookingController.js";

const router = express.Router();

// 1. CREATE: New Booking
router.post("/send", sendBooking);

// 2. READ: All Bookings (Admin Panel)
router.get("/getall", getAllBookings);

// 3. READ: Specific  bookings (User Dashboard)
router.get("/my-bookings", getMyBookings); 

// 4. UPDATE: Booking update (Time/Date/Status)
router.put("/update/:id", updateBooking); 

// 5. DELETE: Booking delete/cancel
router.delete("/delete/:id", deleteBooking);

export default router;