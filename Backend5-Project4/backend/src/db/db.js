import mongoose from "mongoose";

async function connectDB() {
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("DB connected successfull")
    } catch (error) {
        console.error("DB connection error: ", error)
    }
}

export default connectDB