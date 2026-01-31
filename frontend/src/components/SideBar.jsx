import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import api from "../lib/axios";
import { useQuery } from "@tanstack/react-query";
import { fetchNotes} from "../api/notes.js";

const SideBar = () => {

    const { id: activeNoteId } = useParams();

    const { data: notes = [], isLoading } = useQuery({
        queryKey: ["notes"],
        queryFn: fetchNotes,
        staleTime: 1000 * 60 * 5,
    });
    console.log(notes);
    notes.sort((b, a) => a.pinned - b.pinned || a.updatedAt.localeCompare(b.updatedAt));
    return (
        <aside className="w-80 flex-shrink-0 h-full border-text-amber/10 matrix:border-text-matrix/10 toxic:border-text-toxic/10 ghost:border-text-ghost/10 overflow-y-auto border-r  p-4 no-scrollbar">
            {isLoading && (
                <div className="text-sm text-text-amber matrix:text-text-matrix toxic:text-text-toxic ghost:text-text-ghost  ">Loading…</div>
            )}

            <ul className="flex flex-col gap-2 mt-4 list-none">
                {notes.map((note) => {
                    const isActive = note._id === activeNoteId;

                    return (
                        <li key={note._id}>
                            <Link
                                to={`/note/${note._id}`}
                                className={`
                  block px-3 py-2 rounded-md
                  transition-colors 
                  ${
                                    isActive
                                        ? "bg-white/10 text-text-amber matrix:text-text-matrix toxic:text-text-toxic ghost:text-text-ghost"
                                        : "text-text-amber matrix:text-text-matrix toxic:text-text-toxic ghost:text-text-ghost hover:bg-white/10"
                                }
                `}
                            >
                                {isActive?`> ${note.title}`:`${note.title}`}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </aside>
    );
};

export default SideBar;
