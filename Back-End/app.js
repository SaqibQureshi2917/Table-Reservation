import express from "express"; 
import cors from "cors";      
import bookingRouter from "./routes/bookingRoute.js";
import tableRouter from "./routes/tableRoute.js";

const app = express(); 

app.use(cors({
    origin: "http://localhost:5173", 
    methods: ["GET", "POST", "PUT", "DELETE"],
    credentials: true
}));

app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use("/api/v1/booking", bookingRouter);
app.use("/api/v1/table", tableRouter); 
// Testing Route
app.get("/", (req, res) => {
    res.json({ message: "Backend is working fine!" });
});

export default app; 