import React, {useEffect, useState} from "react";
import Navbar from "../components/NavBar.jsx";
import SideBar from "../components/SideBar.jsx";
import TerminalBox from "../components/TerminalBox.jsx";
import RateLimitedUI from "../components/RateLimitedUI";

import api from "../lib/axios";
import toast from "react-hot-toast";
import NoteCard from "../components/NoteCard";
import NotesNotFound from "../components/NotesNotFound";
import { Link } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { fetchNotes } from "../api/notes";
import { useTheme } from "../components/ThemeContext.jsx";
import { getCurrentUser } from "../api/auth.js";

const HomePage = () => {

  const [isRateLimited, setIsRateLimited] = useState(false);
  // const [notes, setNotes] = useState([]);
  // const [loading, setLoading] = useState(true);

  // useEffect(() => {
  //   const fetchNotes = async () => {
  //     try {
  //       const res = await api.get("/notes");
  //       console.log(res.data);
  //       setNotes(res.data);
  //       setIsRateLimited(false);
  //     } catch (error) {
  //       console.log("Error fetching notes");
  //       console.log(error.response);
  //       if (error.response?.status === 429) {
  //         setIsRateLimited(true);
  //       } else {
  //         toast.error("Failed to load notes");
  //       }
  //     } finally {
  //       setLoading(false);
  //     }
  //   };
  //
  //   fetchNotes();
  // }, []);

  const { data: notes = [], isLoading, isError, error, } = useQuery({
    queryKey: ["notes"],
    queryFn: fetchNotes,
    staleTime: 1000 * 60 * 5,
  })
    const testing = async() => {

    };
  testing();
  const { theme, setTheme } = useTheme();


    return (
      <div className="h-screen bg-bg-amber matrix:bg-bg-matrix toxic:bg-bg-toxic ghost:bg-bg-ghost overflow-hidden" >
        <Navbar />
        {isRateLimited && <RateLimitedUI />}

        {isLoading && (
            <div className="text-center text-red-500 py-10">
              Loading notes...
            </div>
        )}

        {notes.length === 0 && !isRateLimited && <NotesNotFound />}

        {notes.length > 0 && !isRateLimited && (
            <div className="">

              <div className="flex h-[calc(100vh-4rem)]">
                {/* Sidebar */}
                <SideBar />
              {/* CONTENT — centered */}
              <div className="flex flex-col overflow-y-auto no-scrollbar">
                <div className="max-w-7xl mx-auto ">
                  <div className="">
                    {notes.map((note) => (
                        <NoteCard key={note._id} note={note} />
                    ))}
                  </div>
                </div>
              </div>


            </div>
              <TerminalBox notes={notes} />
            </div>

        )}
        <div className="absolute inset-0 scanlines pointer-events-none" />
        <div className={`absolute inset-0 ${theme==="amber"?"glow_amber":theme==="matrix"?"glow_matrix":theme==="toxic"?"glow_toxic":"glow_ghost"} pointer-events-none`}/>
      </div>
  );

};
export default HomePage;