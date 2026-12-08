const mongoose = require("mongoose")
const dotenv=require("dotenv").config()

async function connectDB(){
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("Connected to DB Successfully")
    
}

module.exports = connectDB