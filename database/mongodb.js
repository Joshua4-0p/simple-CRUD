import mongoose from "mongoose";
import { MONGO_URI, NODE_ENV } from "../config/env.js";

//first thing is to check if the connection that is MONGO_URI exists
// in the .env file and is already established

if (!MONGO_URI) {
    throw new Error ("check if MONGO_URI exists in either the .env.<production || development>.local file");
}

const connectDB = async() => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log(`MongoDB connected to ${NODE_ENV} mode successfully`);
    }
    catch (error) {
        console.error("Error connecting to MongoDB:", error.message);
        process.exit(1);
    }
}

export default connectDB;