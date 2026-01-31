import mongoose from "mongoose";

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    pinned: {
        type: Boolean,
        required: true,
        default: false

    }
},
{ timestamps: true} //createdAt, updatedAt

);

const Note = mongoose.model("Note", noteSchema);

export default Note;