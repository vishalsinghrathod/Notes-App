import express from "express";
import cors from 'cors';
import noteRoutes from './routes/note.routes.js'
import dotenv from "dotenv";
import { connectDB } from "./config/db.js";

// Load environment variables
dotenv.config();
const app = express();

//middleware
app.use(cors());
app.use(express.json());
app.use(express.static("public"));

//Connect to Database
connectDB();

// Routes
app.use('/', noteRoutes)


//Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`)
});