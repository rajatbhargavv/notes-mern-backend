import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import notesRoutes from "./src/routes/notesRoutes.js";
import connectDB from "./src/config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./src/middlewear/rateLimiter.js";
dotenv.config();

mongoose.set("bufferCommands", false);

const app = express();
const PORT = process.env.PORT || 5000;

console.log('MONGO_URL from env:', process.env.MONGO_URL ? 'present' : 'missing');

app.use(cors());
app.use(express.json());
// app.use((req,res,next)=>{
//     console.log(`request method is ${req.method}\nrequest URL is ${req.url}`);
// })

app.use(rateLimiter); // Apply the rate limiter middleware to all routes

app.use("/api/notes", notesRoutes);

const startServer = async () => {
    const connected = await connectDB();

    app.listen(PORT, ()=> {
        console.log(`server is running on port ${PORT}`);
        if (!connected) {
            console.log("Server started without a live MongoDB connection. Check the Atlas URL, network access, and IP allowlist.");
        }
    });
};

startServer();