const express = require("express")
const noteModel = require("./model/note.model")

const app = express()
app.use(express.json())

app.post("/notes", async (req, res) => {
    const data = req.body

    await noteModel.create({
        title: data.title,
        description: data.description
    })

    res.status(201).json({
        message: "note created successfully"
    })
})

app.get("/notes", async (req, res) => {
    const notes = await noteModel.find() // [{},{}] || []

    res.status(200).json({
        message: "notes fetched successfully",
        notes: notes
    })
})

app.get("/notes/:note", async (req, res) => {
    const note = await noteModel.findOne({
        title: req.params.note // {} || null
    })

    res.status(200).json({
        message: "selected note fetched successfully",
        note: note
    })
})

app.delete("/notes/:id", async (req, res) => {
    const id = req.params.id
    await noteModel.findByIdAndDelete({
        _id: id
    })

    res.status(200).json({
        message: "note deleted successfully",
    })
})

app.patch("/notes/:id", async (req, res) => {
    const id = req.params.id
    const description = req.body.description

    await noteModel.findOneAndUpdate(
        {
            _id: id
        },
        {
            description: description
        }
    )

    res.status(200).json({
        message: "note udated successfully"
    })
})

module.exports = app