import dotenv from "dotenv"
import app from "./src/app.js";
import connectDB from "./src/db/db.js";

dotenv.config()

connectDB()

app.listen(process.env.PORT || 3000, () => {
    console.log(`server is running on http://localhost:${process.env.PORT}/ `)
})