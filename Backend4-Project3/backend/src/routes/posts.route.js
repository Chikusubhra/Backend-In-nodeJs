import express from "express";
import jwt from "jsonwebtoken";
import userModel from "../model/user.model.js";

const router = express.Router()

router.post("/create", async (req, res) => {
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            message: "unauthorized"
        })
    }

    try {
        const decode = jwt.verify(token, process.env.JWT_SECRET)

        const user = await userModel.findOne({
            _id: decode.id
        })

        console.log(user)
        
    } catch (error) {
        res.status(401).json({
            message: "token is invalid"
        })
    }

    res.send("post created successfully")
})

export default router