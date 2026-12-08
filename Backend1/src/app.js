import express from "express"

const app = express()

app.use(express.json())

const notes = []

app.post("/notes", (req, res) => {
    notes.push(req.body)
    res.status(201).json({
        message: "note created successfully"
    })
})

app.get("/notes", (req, res) => {
    res.status(200).json({
        message: "notes fetched successfully",
        notes: notes
    })
})

app.delete("/delete/:id", (req, res) => {
    const delete_note_id = req.params.id
    notes.pop(delete_note_id)

    res.status(200).json({
        message: "note deleted successfully"
    })
})

app.patch("/notes/:id", (req, res) => {
    const index = req.params.id
    const description = req.body.description

    notes[index].description = description

    res.status(200).json({
        message: "note updated successfully"
    })
})



app.get("/", (req, res) => {
    res.send("Hello Kitty 23cse658subhrajitdas_db_user IGHpxpZDv7b9xMww mongodb+srv://23cse658subhrajitdas_db_user:IGHpxpZDv7b9xMww@cluster0.bxdisr9.mongodb.net/")
})

export default app