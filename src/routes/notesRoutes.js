import express from 'express';

import { getNotes, createNote, updateNote, deleteNote, getNote, softDelete } from '../controllers/notesController.js';

const router = express.Router();

router.get("/", getNotes);              // getting all notes
router.get("/:id", getNote);            // getting specific note
router.post("/", createNote);           // creating note
router.put("/:id", updateNote);         // updating note
router.delete("/:id", deleteNote);      // deleting note
router.delete("/del/:id", softDelete);  // soft deleting note

export default router;