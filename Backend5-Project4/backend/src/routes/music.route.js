import express from "express";
import { createAlbum, createMusic } from "../controllers/music.controller.js";
import multer from "multer";


const upload = multer({
    storage: multer.diskStorage({})
})

const router = express.Router()

router.post("/upload", upload.single("music"), createMusic)

router.post("/album", createAlbum)

export default router