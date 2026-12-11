import express from "express";
import cors from "cors"
import multer from "multer";
import uploadFile from "./service/storage.service.js";
import postModel from "./model/post.model.js";

const app = express()
app.use(cors())
app.use(express.json())

const upload = multer({ storage: multer.diskStorage({}) })

app.post("/create-post", upload.single("image"), async (req, res) => {
    // console.log(req.body)
    // console.log(req.file)
    // console.log(req.file.path)
    // console.log(req.file.originalname)

    const result = await uploadFile(req.file.path, req.file.originalname)

    // console.log(result)

    const post = await postModel.create({
        image: result.url,
        caption: req.body.caption
    })

    res.status(201).json({
        message: "post created successfully",
        post
    })
})

app.get("/posts", async (req, res) => {
    const posts = await postModel.find()

    res.status(200).json({
        message: "posts fetched successfully",
        posts: posts
    })
})

/*

app.delete("/posts/:id", async (req, res) => {
    const id = req.params.id

    await postModel.findOneAndDelete({
        _id: id
    })

    res.status(200).json({
        message:"post deleted successfully"
    })
})
    
*/

export default app