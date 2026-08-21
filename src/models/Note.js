import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
    noteID: {
        type: String,
        required: true,
    },
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true,
    },
    tags: {
        type: [String],
        default: []
    },
    trash: {
        type: Boolean,
        default: false,
    },
}, {
    timestamps: true
});

const Note = mongoose.model("Note", noteSchema);

export default Note;