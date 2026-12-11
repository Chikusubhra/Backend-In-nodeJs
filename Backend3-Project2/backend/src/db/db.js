import dotenv from "dotenv"
import mongoose from "mongoose";

dotenv.config()

async function connectDB() {
    await mongoose.connect(process.env.MONGODB_URL)
    console.log("connected to DB successfully")    
}

export default connectDB