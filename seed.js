import mongoose from "mongoose";
import dotenv from "dotenv";
import Note from "./src/models/Note.js";

dotenv.config();

const dummyNotes = [
    {
        noteID: "NID-" + crypto.randomUUID(),
        title: "Welcome to MERN Notes",
        content: "This is your first dummy note created in the notes_app database! You can view, edit, and manage all your notes seamlessly.",
        tags: ["welcome", "mern", "getting-started"]
    },
    {
        noteID: "NID-" + crypto.randomUUID(),
        title: "Fullstack API Integration",
        content: "The React frontend communicates with the Express REST API backend over HTTP to perform CRUD operations on MongoDB.",
        tags: ["react", "express", "api"]
    },
    {
        noteID: "NID-" + crypto.randomUUID(),
        title: "Database Configuration",
        content: "All note records are securely stored and indexed in the notes_app MongoDB database cluster.",
        tags: ["mongodb", "database", "atlas"]
    }
];

const seedDB = async () => {
    try {
        if (!process.env.MONGO_URL) {
            throw new Error("MONGO_URL is missing in environment variables.");
        }
        console.log("Connecting to MongoDB for seeding...");
        await mongoose.connect(process.env.MONGO_URL);
        console.log("Connected to MongoDB successfully.");

        // Clear existing notes or add dummy notes if collection is empty
        const count = await Note.countDocuments();
        if (count === 0) {
            await Note.insertMany(dummyNotes);
            console.log(`Inserted ${dummyNotes.length} dummy notes into 'notes_app' database.`);
        } else {
            console.log(`Database already has ${count} note(s). Adding dummy notes...`);
            await Note.insertMany(dummyNotes);
            console.log(`Successfully added ${dummyNotes.length} new dummy notes!`);
        }

        process.exit(0);
    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

seedDB();
