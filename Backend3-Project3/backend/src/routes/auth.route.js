import express from "express";
import { registerUser } from "../controllers/auth.controller.js";


const router = express.Router()


// post /register --> /api/auth/register
router.post("/register", registerUser)

/*
router.get("/test", (req, res) => {
    console.log("cookies: ", req.cookies)
    res.json({
        message: "test route",
        cookies: req.cookies
    })
})
*/



export default router