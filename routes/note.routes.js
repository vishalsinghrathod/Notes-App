import express from 'express'
import {
    createNote,
    getAllNotes,
    getNoteById,
    updateNote,
    deleteNote,
    toggleNoteStatus,
} from "../controllers/note.controller.js";

const route = express.Router();

route.get("/", (req, res) => {
    res.send('Notes API is running')
});

//Create Note
route.post('/add', createNote);

//Get all Notes
route.get('/notes', getAllNotes);

//Get single Note
route.get('/notes/:id', getNoteById);

//Update Note
route.put('/notes/:id', updateNote);

//Delete Note
route.delete('/notes/:id', deleteNote);

//Toggle Note status
route.patch('/notes/:id/toggle', toggleNoteStatus);


export default route;