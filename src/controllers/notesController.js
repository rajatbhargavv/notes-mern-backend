import { UUID } from "mongodb";
import Note from "../models/Note.js";

export const getNotes = async (_, res) => {
    // res.send("you got 5 notes");
    try {
        const notes = await Note.find().sort({ createdAt: -1 });        // newest first.
        res.status(200).json({ "notes": notes });
    } catch (error) {
        console.log("error in fetchinig the notes", error);
        res.status(500).json({ "message": "internal server error" });
    }
}

export const getNote = async (req, res) => {
    try {
        const note = await Note.findOne({ "noteID": req.params.id });
        if (!note) return res.status(404).json({
            "message": "not found"
        });
        res.status(200).json({
            "message": "note found",
            "note": note
        });
    } catch (error) {
        console.log("could not load the note", error);
        res.status(500).json({ "message": "could not load the note" });
    }
}

export const createNote = async (req, res) => {
    try {
        const { title, content, tags } = req.body;
        const noteID = "NID-" + crypto.randomUUID;
        const newNote = new Note({ noteID, title, content, tags });
        await newNote.save();
        res.status(201).json({ "message": "note created successfully", note: newNote });
    } catch (error) {
        console.log("error in creating the note", error);
        res.status(500).json({ "message": "internal server error" });
    }
}

export const updateNote = async (req, res) => {
    try {
        const { noteID, title, content, tags } = req.body;
        const updated = await Note.findOneAndUpdate(
            { noteID },
            { noteID, title, content, tags },
            { new: true, runValidators: true }
        );
        if (!updated) {
            return res.status(404).json({ message: "note not found" });
        }
        res.status(200).json({ message: "note updated successfully", note: updated });
    } catch (error) {
        console.log("error updating the note", error);
        res.status(500).json({ "message": "error updating the note" });
    }
}

export const deleteNote = async (req, res) => {
    try {
        const isDeleted = await Note.findByIdAndDelete(req.params.id);
        if (!isDeleted) return res.status(404).json({ "message": "note not found" });
        res.status(200).json({ "message": "note deleted successfully" })
    } catch (error) {
        console.log("can not delete the note", error);
        res.status(500).json({ "message": "can not delete the node." });
    }
}

export const softDelete = async (req, res) => {
    try {
        console.log("hitted the endpoint");
        const note = await Note.findOneAndUpdate({
            noteID: req.params.id
        }, {
            trash: true
        });
        console.log("trashed the note");
        if (!note) {
            return res.status(404).json({ "message": "Note not found" });
        }
        return res.status(200).json({ "message": "Note moved to trash", note });
    } catch (error) {
        return res.status(500).json({ "message": "something went wrong, internal server error" });
    }
}