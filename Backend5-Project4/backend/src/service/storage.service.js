import dotenv from "dotenv"
import { ImageKit } from "@imagekit/nodejs";
import fs from "fs"

dotenv.config()

const ImageKitClient = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile(filePath, originalName) {
    try {
        const result = await ImageKitClient.files.upload({
            file: fs.createReadStream(filePath),
            fileName: "music_" + Date.now() + "_" + originalName,
            folder: "Backend-5-Project-4/musics"
        })

        return result

    } catch (error) {
        console.error("upload file error: ", error)
    }
}

export { uploadFile }