import Note from "../models/Note.js";

export const getNotes = async (_,res)=>{
    // res.send("you got 5 notes");
    try {
        const notes = await Note.find().sort({ createdAt: -1 });        // newest first.
        res.status(200).json({"notes": notes});
    } catch (error) {
        console.log("error in fetchinig the notes", error);
        res.status(500).json({"message": "internal server error"});
    }
}

export const getNote = async (req,res) => {
    try {
        const note = await Note.findById(req.params.id);
        if(!note) res.status(404).json({
            "message" : "not found"
        });
        res.status(200).json({
            "message": "note found",
            "note": note
        });
    } catch (error) {
        console.log("could not load the note", error);
        res.status(500).json({"message": "could not load the note"});
    }
}

export const createNote = async (req,res)=>{
    try {
        const {title, content} = req.body;
        const newNote = new Note({title, content});
        await newNote.save();
        res.status(201).json({"message": "note created successfully"});
    } catch (error) {
        console.log("error in creating the note", error);
        res.status(500).json({"message": "internal server error"});
    }
}

export const updateNote = async (req, res) => {
    try {
        const {title, content} = req.body;
        const updated = await Note.findByIdAndUpdate(
            req.params.id,
            { title, content },
            { new: true, runValidators: true }
        );
        if (!updated) {
            return res.status(404).json({ message: "note not found" });
        }
        res.status(200).json({ message: "note updated successfully", note: updated });
    } catch (error) {
        console.log("error updating the note", error);
        res.status(500).json({"message": "error updating the note"});
    }
}

export const deleteNote = async (req, res) => {
    try {
        const isDeleted = await Note.findByIdAndDelete(req.params.id);
        if (!isDeleted) res.status(404).json({"message" : "note not found"});
        res.status(200).json({"message" : "note deleted successfully"})
    } catch (error) {
        console.log("can not delete the note", error);
        res.status(500).json({"message" : "can not delete the node."}); 
    }
}