import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { LoaderIcon } from "lucide-react";
import toast from "react-hot-toast";
import Navbar from "../components/NavBar.jsx";
import SideBar from "../components/SideBar.jsx";
import useCreateNote from "../hooks/useCreateNote.js";
import TerminalBox from "../components/TerminalBox.jsx";
import { useTheme } from "../components/ThemeContext.jsx";
import { getCurrentUser } from "../api/auth.js"
const CreatePage = () => {
    const [loading, setLoading] = useState(false);
    const [userId, setUserId] = useState(null);
    const Ref = useRef(null);
    const titleRef = useRef(null);
    const contentRef = useRef(null);
    const navigate = useNavigate();

    const { mutate: createNote, isPending: saving } = useCreateNote();
    const { theme, setTheme } = useTheme();



    useEffect(() => {

        titleRef.current?.focus();
        const userData = async () => {
            const user = await getCurrentUser();
            console.log(user);

            console.log(user.user.id);
            setUserId(user.user.id);

        };
        userData();
    }, []);
    console.log("hey");
    console.log(userId);
    const handleSubmit = (e) => {
        e.preventDefault();

        const newNote = {
            title: titleRef.current?.textContent || "",
            content: contentRef.current?.textContent || "",
            user: userId,

        };

        if (!newNote.title.trim() || !newNote.content.trim()) {
            toast.error("Please add a title or content");
            return;
        }

        createNote(newNote, {
            onSuccess: (createdNote) => {
                const noteId = createdNote._id;
                navigate(`/note/${noteId}`);
            },
        });
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <LoaderIcon className="animate-spin size-10" />
            </div>
        );
    }
    const handleTitleKeyDown = (e) => {
        const alt = e.altKey;

        if (e.key === "Enter") {
            console.log("enter");
            e.preventDefault();
            e.currentTarget.blur();
            contentRef.current?.focus();
        }
    };

    const handleContentKeyDown = (e) => {
        const alt = e.altKey;
        if (alt && e.key === "p") {
            console.log("test");
            e.preventDefault();
            e.currentTarget.blur();
            handleSubmit(e);
        }
        if (e.key === "Enter") {
            console.log("great");
        }
    };
    return (
        <div className="h-screen overflow-hidden bg-bg-amber matrix:bg-bg-matrix toxic:bg-bg-toxic ghost:bg-bg-ghost">
            <Navbar />
            <div className="flex h-[calc(100vh-4rem)]">
                <SideBar />
                <main className="flex-1 overflow-y-auto px-20 py-6 no-scrollbar">
                    <h1
                        ref={titleRef}
                        contentEditable="plaintext-only"
                        suppressContentEditableWarning
                        onKeyDown={handleTitleKeyDown}
                        className="text-text-amber matrix:text-text-matrix toxic:text-text-toxic ghost:text-text-ghost text-[36px] mb-8 outline-none"
                    />

                    <div
                        ref={contentRef}
                        contentEditable="plaintext-only"
                        suppressContentEditableWarning
                        onKeyDown={handleContentKeyDown}
                        className="text-text-amber/45 matrix:text-text-matrix/45 toxic:text-text-toxic/45 ghost:text-text-ghost/45 text-[16px] whitespace-pre-wrap outline-none leading-relaxed mb-[200px] caret-text-amber matrix:caret-text-matrix toxic:caret-text-toxic ghost:caret-text-ghost"
                    />
                </main>


            </div>
            <TerminalBox titleRef={titleRef} contentRef={contentRef} />
            <div className="absolute inset-0 scanlines pointer-events-none" />
            <div className={`absolute inset-0 ${theme==="amber"?"glow_amber":theme==="matrix"?"glow_matrix":theme==="toxic"?"glow_toxic":"glow_ghost"} pointer-events-none`}/>
        </div>
    );
};

export default CreatePage;
