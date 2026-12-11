import dotenv from "dotenv"
import ImageKit from "@imagekit/nodejs"
import fs from "fs"

dotenv.config()

// console.log("Loaded Key:", process.env.IMAGEKIT_PRIVATE_KEY ?  "Yes" : "MISSING");

const imagekit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile(filePath, originalName) {
    try {
        const result = await imagekit.files.upload({
            file: fs.createReadStream(filePath),
            fileName: originalName || "image.jpg"
        })

        return result
    } finally {
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath)
        }
    }
}

export default uploadFile