import mongoose from "mongoose";

const connectDB = async () => {
    try{
        await mongoose.connect(process.env.MONGO_URL, {
            serverSelectionTimeoutMS: 10000,
        });
        console.log("MongoDB connected successfully");
        return true;
    }catch (error){
        console.error("Error connecting to MongoDB:", error);
        return false;
    }
}

export default connectDB;