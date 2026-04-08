import app from "./app.js"; 
import dotenv from "dotenv";
import mongoose from "mongoose";

dotenv.config({ path: "./config/config.env" }); 

const PORT = process.env.PORT || 4000; 
const DB = process.env.MONGO_URI;

// Database Connection
mongoose.connect(DB)
  .then(() => {
    console.log("Database Connected Successfully! ");
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT} `);
    });
  })
  .catch((err) => {
    console.log("Database Connection Error: ", err);
  });