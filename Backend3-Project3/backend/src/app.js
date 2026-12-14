import express from "express";
import authRoutes from "./routes/auth.route.js"
import cookieParser from "cookie-parser";
import postRoutes from "./routes/posts.route.js"

const app = express()
app.use(express.json())
app.use(cookieParser())


app.use("/api/auth", authRoutes)
app.use("/api/posts", postRoutes)





app.get("/", (req, res) => {
    res.send("Successful...")
})

export default app