import api from "../lib/axios";
import { getCurrentUser } from "./auth.js"
import {useEffect} from "react";


export const fetchNotes = async () => {
    const { id, username } = JSON.parse(localStorage.getItem("user"));

    const res = await api.get("/notes");

    return res.data.filter(note => note.user === id);
};

export const createNote = async (note) => {
    const res = await api.post("/notes", note);
    return res.data;
};

export const updateNote = async ({ id, data }) => {
    const res = await api.put(`/notes/${id}`, data);
    return res.data;
};

export const deleteNote = async (id) => {
    await api.delete(`/notes/${id}`);
    return id;
};
