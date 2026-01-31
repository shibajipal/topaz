import { useEffect, useState, useRef, } from 'react';
import { useNavigate, useLocation, useParams } from 'react-router';
import api from "../lib/axios.js";
import toast from "react-hot-toast";
import sound from "../assets/typewriter_sound_effect.wav";
import { useQuery } from "@tanstack/react-query";
import { fetchNotes } from "../api/notes.js";
import { useTheme } from "./ThemeContext.jsx";
import useDeleteNote from "../hooks/useDeleteNote.js";
import useUpdateNote from "../hooks/useUpdateNote.js";
import { useAuth } from "./AuthContext.jsx";
const TerminalBox = ({ titleRef, contentRef }) => {
    useEffect(() => {
        const handleGlobalKeyDown = (event) => {

            if (event.altKey && event.key.toUpperCase() === "T") {
                event.preventDefault();
                terminalRef.current.focus();
            }
        };

        // Add the listener when the component mounts
        window.addEventListener('keydown', handleGlobalKeyDown);

        // Clean up the listener when the component unmounts
        return () => {
            window.removeEventListener('keydown', handleGlobalKeyDown);
        };
    }, []); // Empty dependency array means this runs once
    const { data: notes = [] } = useQuery({
        queryKey: ["notes"],
        queryFn: fetchNotes,
        staleTime: 1000 * 60 * 5,
    });
    const { logout } = useAuth();
    const { id } = useParams();
    const navigate = useNavigate();
    const location = useLocation();
    const [command, setCommand] = useState("");
    const { mutate: deleteNoteMutation } = useDeleteNote();
    const terminalRef = useRef(null);
    const { mutate: updateNote, isPending: saving } = useUpdateNote();
    const handleDelete = (id) => {
        if (!window.confirm("Are you sure you want to delete this note?")) return;

        deleteNoteMutation(id, {
            onSuccess: () => {
                navigate("/");
            },
        });
    };
    const handleSave = async (note) => {
        console.log(note);
        const updatedNote = {
            ...note,
            pinned: true
        };



        updateNote({ noteId: note._id, updatedNote },
            {
                onSuccess: () => {
                    toast.success("Note updated successfully");

                },
                onError: (err) => {
                    console.log("Error saving the note:", err);
                    toast.error("Failed to update note");
                },
            }
        )
    };
    // cons handleDeleteAnyNote = () => {
    //     if (!window.confirm("Are you sure you want to delete this note?")) return;
    //
    // }
    const handleTabCompletion = (command) => {
        const [comm, name] = command.split(" ");

        console.log("completion", name);
        for (const note of notes) {
            if (note.title.startsWith(name)) {
                setCommand(comm + " " + note.title);
                break;
            }
        }

    }
    const { theme, setTheme } = useTheme();

    const audio = new Audio(sound);
    const play = async () => { new Audio(sound).play(); };
    // const handleTitleFocus = (e) => {
    //     const el = e.currentTarget;
    //
    //     // Remove any accidental line breaks
    //     el.textContent = el.textContent.replace(/\n/g, "");
    //
    //     // Move cursor to end
    //     const range = document.createRange();
    //     const selection = window.getSelection();
    //
    //     range.selectNodeContents(el);
    //     range.collapse(false);
    //
    //     selection.removeAllRanges();
    //     selection.addRange(range);
    // };

    const focusTitleEditableAtEnd = (ref) => {
        const el = ref.current;
        if (!el) return;

        el.focus();

        requestAnimationFrame(() => {
            const selection = window.getSelection();
            const range = document.createRange();

            // Target the actual text inside the H1, not the H1 itself
            if (el.childNodes.length > 0) {
                const lastNode = el.childNodes[el.childNodes.length - 1];
                range.setStartAfter(lastNode);
                range.collapse(true);
            } else {
                range.selectNodeContents(el);
                range.collapse(false);
            }

            selection.removeAllRanges();
            selection.addRange(range);
        });
    };

    const handleCommand = (command) => {


        if (command.startsWith("view")) {
            const searchedNote = command.substring(5);
            if (command === "view all") {
                navigate("/");
            }



            console.log("notes are here", notes);
            notes.map((note) => {
                console.log(note.title);
                if (note.title === searchedNote) {
                    navigate(`/note/${note._id}`);
                }
            })
        }
        if (command.startsWith("delete")) {
            if (command === "delete") {
                console.log(id);
                handleDelete(id);
            }
            else {
                const searchedNote = command.substring(7);
                console.log(searchedNote);
                for (const note of notes) {
                    if (note.title === searchedNote) {
                        handleDelete(note._id);
                        break;
                    }
                }
            }
        }
        if (command.startsWith("pin")) {
            const searchedNote = command.substring(4);
            console.log(searchedNote);
            for (const note of notes) {
                if (note.title === searchedNote) {

                    handleSave(note);
                    console.log(note);
                }

            }
        }
        if (command.startsWith("unpin")) {
            const searchedNote = command.substring(6);
            for (const note of notes) {
                if (note.title === searchedNote) {
                    handleSave(note);
                    console.log(note);
                }
            }
        }
        if (command === "logout") {
            console.log("logout");
            logout();
            navigate("/auth");
        }
        // commands to change the theme, will make this cleaner later
        if (command === "crt amber") {
            setTheme("amber");
        }
        if (command === "crt matrix") {
            setTheme("matrix");
        }
        if (command === "crt toxic") {
            setTheme("toxic")
        }
        if (command === "crt ghost") {
            setTheme("ghost");
        }
        if (command === 'edit title') {
            focusTitleEditableAtEnd(titleRef);
        }
        if (command === "edit content") {
            focusTitleEditableAtEnd(contentRef);
        }
        if (command === "home") {
            navigate("/");
        }
        if (command.startsWith("create")) {
            navigate("/create");
            console.log("creating");
        }
        if (command === "logout") {
            console.log("logout");
            logout();
            navigate("/auth");
        }

    }
    return (
        <div className="fixed bottom-6 left-[500px] z-50 flex-shrink-0 min-w-[600px] max-w-[600px]">
            <div
                className="
        width-1000px
          flex items-center gap-3
          bg-bg-amber/50 matrix:bg-bg-matrix/50 toxic:bg-bg-toxic/50 ghost:bg-bg-ghost/50
          border-[1.5px] border-text-amber/40 matrix:border-text-matrix/40 toxic:border-text-toxic/40 ghost:border-text-ghost/40
          rounded-xl
          px-4 py-3
          shadow-lg
          backdrop-blur

        "
            >
                <textarea
                    ref={terminalRef}
                    id="command"
                    rows={1}
                    placeholder="type commands"
                    autoComplete="off"
                    value={command}
                    onChange={(e) => setCommand(e.target.value)}
                    onKeyDown={(e) => {
                        // if (e.key === "e"){
                        //     play();
                        // }
                        // if (command !== ""){
                        //     play();
                        // }
                        if (e.key === "Enter") {
                            e.preventDefault();
                            handleCommand(command);
                            setCommand("");
                            return;
                        }

                        if (e.key === "Tab") {
                            e.preventDefault();
                            handleTabCompletion(command);
                        }

                    }}
                    className="bg-transparent outline-none text-text-amber matrix:text-text-matrix toxic:text-text-toxic ghost:text-text-ghost resize-none w-full"
                />


            </div>
        </div>
    )
}

export default TerminalBox;