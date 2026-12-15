import musicModel from "../model/music.model.js";
import jwt from "jsonwebtoken";
import { uploadFile } from "../service/storage.service.js";
import albumModel from "../model/album.model.js";


async function createMusic(req, res) {
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            message: "unauthorized"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (decoded.role !== "artist") {
            return res.status(403).json({
                message: "you don't have the access to create any type of music"
            })
        }

        const { title } = req.body
        const file = req.file

        const result = await uploadFile(file.path, file.originalname)

        const music = await musicModel.create({
            uri: result.url,
            title,
            artist: decoded.id
        })

        res.status(201).json({
            message: "music created successfully",
            music: {
                id: music._id,
                uri: music.uri,
                title: music.title,
                artist: music.artist
            }
        })
    } catch (error) {
        console.error("Error: ", error)
        return res.status(401).json({
            message: "unauthorized"
        })
    }
}


async function createAlbum(req, res) {
    const token = req.cookies.token

    if (!token) {
        return res.status(401).json({
            message: "unauthorized"
        })
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET)

        if (decoded.role !== "artist") {
            return res.status(403).json({
                message: "you don't have access to create album"
            })
        }

        const { title, musics } = req.body

        const album = albumModel.create({
            title,
            artist: decoded.id,
            musics: musics
        })

        res.status(201).json({
            message: "album created successfully",
            album: {
                id: album._id,
                title: album.title,
                artist: album.artist,
                musics: album.musics
            }
        })

    } catch (error) {
        console.error("Error: ", error)
        return res.status(401).json({
            message: "unauthorized"
        })
    }


}


export { createMusic, createAlbum }