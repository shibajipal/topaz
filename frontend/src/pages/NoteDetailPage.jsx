import React, { useEffect, useCallback } from "react";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import api from "../lib/axios";
import toast from "react-hot-toast";
import { ArrowLeftIcon, LoaderIcon, Trash2Icon } from "lucide-react";
import Navbar from "../components/NavBar.jsx";
import SideBar from "../components/SideBar.jsx";
import { useRef } from "react";
import { useSound } from "../hooks/useSound.js";
import TerminalBox from "../components/TerminalBox.jsx";
import { useTheme } from "../components/ThemeContext.jsx";
import useUpdateNote from "../hooks/useUpdateNote.js";
import useDeleteNote from "../hooks/useDeleteNote.js";

const NoteDetailPage = () => {

  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  // Formatting states - track if each format is currently active
  const [isBold, setIsBold] = useState(false);
  const [isItalic, setIsItalic] = useState(false);
  const [isUnderline, setIsUnderline] = useState(false);

  // Track pending format triggers (e.g., user typed ":b" but hasn't pressed space yet)
  const pendingFormatRef = useRef(null);

  const navigate = useNavigate();

  const titleRef = useRef(null);
  const contentRef = useRef(null);

  const playKeySound = useSound("../assets/typewriter_sound_effect.mp3");

  const { id } = useParams();

  // Use the update mutation hook
  const { mutate: updateNote, isPending: saving } = useUpdateNote();
  const { mutate: deleteNote } = useDeleteNote();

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

  // Helper function to remove the trigger text (e.g., ":b ") from the content
  const removeFormatTrigger = useCallback((trigger) => {
    const selection = window.getSelection();
    if (!selection.rangeCount) return;

    const range = selection.getRangeAt(0);
    const container = range.startContainer;

    if (container.nodeType === Node.TEXT_NODE) {
      const text = container.textContent;
      const cursorPos = range.startOffset;

      // Look for the trigger before cursor position
      const beforeCursor = text.substring(0, cursorPos);
      const triggerIndex = beforeCursor.lastIndexOf(trigger);

      if (triggerIndex !== -1) {
        // Remove the trigger text
        const newText = text.substring(0, triggerIndex) + text.substring(cursorPos);
        container.textContent = newText;

        // Restore cursor position
        const newRange = document.createRange();
        const newPos = Math.min(triggerIndex, newText.length);
        newRange.setStart(container, newPos);
        newRange.collapse(true);
        selection.removeAllRanges();
        selection.addRange(newRange);

        return true;
      }
    }
    return false;
  }, []);

  // Apply formatting using execCommand
  const applyFormatting = useCallback((formatType) => {
    const commandMap = {
      'bold': 'bold',
      'italic': 'italic',
      'underline': 'underline'
    };

    const command = commandMap[formatType];
    if (command) {
      document.execCommand(command, false, null);
    }
  }, []);

  useEffect(() => {
    const fetchNote = async () => {
      try {
        const res = await api.get(`/notes/${id}`);
        setNote(res.data);
      } catch (error) {
        console.log("Error in fetching note", error);
        toast.error("Failed to fetch the note");
      } finally {
        setLoading(false);
      }
    };

    fetchNote();

  }, [id]);

  const { theme, setTheme } = useTheme();

  const handleDelete = () => {
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    deleteNote(id, {
      onSuccess: () => {
        navigate("/");
      },
    });
  };

  const handleSave = async () => {
    const updatedNote = {
      ...note,
      title: titleRef.current?.textContent || "",
      content: contentRef.current?.innerHTML || "", // Changed to innerHTML to preserve formatting
    };

    if (!updatedNote.title.trim() || !updatedNote.content.trim()) {
      toast.error("Please add a title or content");
      return;
    }

    updateNote({ noteId: id, updatedNote },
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

  const handleTitleKeyDown = (e) => {
    if (e.key === "Enter") {
      console.log("enter");
      e.preventDefault();
      e.stopPropagation();
      e.currentTarget.blur();
      focusTitleEditableAtEnd(contentRef);
    }
  };

  const handleContentKeyDown = (e) => {
    const alt = e.altKey;
    if (alt && e.key === "p") {
      console.log("test");
      e.preventDefault();
      e.currentTarget.blur();
      handleSave(e);
      navigate("/");
      navigate(`/note/${id}`);
      return;
    }
  };

  // Handle input to detect format triggers
  const handleContentInput = useCallback((e) => {
    const selection = window.getSelection();
    if (!selection.rangeCount) return;

    const range = selection.getRangeAt(0);
    const container = range.startContainer;

    if (container.nodeType !== Node.TEXT_NODE) return;

    const text = container.textContent;
    const cursorPos = range.startOffset;
    const beforeCursor = text.substring(0, cursorPos);

    // Check for format triggers followed by space
    const formatTriggers = [
      { trigger: ':b ', format: 'bold', setState: setIsBold, getState: () => isBold },
      { trigger: ':i ', format: 'italic', setState: setIsItalic, getState: () => isItalic },
      { trigger: ':u ', format: 'underline', setState: setIsUnderline, getState: () => isUnderline },
    ];

    for (const { trigger, format, setState, getState } of formatTriggers) {
      if (beforeCursor.endsWith(trigger)) {
        // Remove the trigger from the text
        const newText = text.substring(0, cursorPos - trigger.length) + text.substring(cursorPos);
        container.textContent = newText;

        // Restore cursor position
        const newRange = document.createRange();
        const newPos = Math.max(0, cursorPos - trigger.length);

        if (newPos <= container.textContent.length) {
          newRange.setStart(container, newPos);
          newRange.collapse(true);
          selection.removeAllRanges();
          selection.addRange(newRange);
        }

        // Toggle the formatting
        setState(prev => !prev);

        // Apply/remove the format using execCommand
        document.execCommand(format, false, null);

        break;
      }
    }
  }, [isBold, isItalic, isUnderline]);

  const handleTitleBeforeInput = (e) => {
    if (e.inputType === "insertParagraph") {
      e.preventDefault();
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-base-200 flex items-center justify-center">
        <LoaderIcon className="animate-spin size-10" />
      </div>
    );
  }

  return (
    <div className={`h-screen overflow-hidden bg-bg-amber matrix:bg-bg-matrix toxic:bg-bg-toxic ghost:bg-bg-ghost`}>
      <Navbar />

      {/* main layout */}
      <div className="flex h-[calc(100vh-4rem)] bg-bg-amber matrix:bg-bg-matrix toxic:bg-bg-toxic ghost:bg-bg-ghost">
        {/* Sidebar */}
        <SideBar />

        {/* Note content */}
        <main className="flex-1  ml-20 mr-10 py-6 bg-bg-amber matrix:bg-bg-matrix toxic:bg-bg-toxic ghost:bg-bg-ghost">
          {/*pls do not touch the contenteditable parts, it somehow works so let that shit work
            and yes i could just change it to an input tag + textarea but no this shit kinda funni*/}
          {/* Title */}
          <h1
            ref={titleRef}
            contentEditable="plaintext-only"
            suppressContentEditableWarning
            onBeforeInput={handleTitleBeforeInput}
            onKeyDown={handleTitleKeyDown}
            className="text-text-amber matrix:text-text-matrix toxic:text-text-toxic ghost:text-text-ghost text-[36px] sticky top-0  mb-8 outline-none overflow-hidden block leading-tight min-h-[1.2em]  bg-bg-amber matrix:bg-bg-matrix toxic:bg-bg-toxic ghost:bg-bg-ghost"
          >{note.title}</h1>

          {/* Content */}
          <div
            className="
              bg-bg-amber matrix:bg-bg-matrix toxic:bg-bg-toxic ghost:bg-bg-ghost
              h-[calc(100vh-12rem)]
              overflow-y-auto
              no-scrollbar
              pr-4
              output
            "
          >
            <div
              ref={contentRef}
              contentEditable="true"
              suppressContentEditableWarning
              onKeyDown={handleContentKeyDown}
              onInput={handleContentInput}
              className={`
                text-text-amber/70 matrix:text-text-matrix/70 toxic:text-text-toxic/70 ghost:text-text-ghost/70
                text-[16px] 
                whitespace-pre-wrap
                outline-none
                leading-relaxed
                mb-[200px]
              `}
              dangerouslySetInnerHTML={{ __html: note.content }}
            />
          </div>

          {/* Formatting indicator */}
          {(isBold || isItalic || isUnderline) && (
            <div className="fixed bottom-20 left-24 flex gap-2 text-xs text-text-amber/50 matrix:text-text-matrix/50 toxic:text-text-toxic/50 ghost:text-text-ghost/50">
              {isBold && <span className="px-2 py-1 bg-bg-amber/20 matrix:bg-bg-matrix/20 toxic:bg-bg-toxic/20 ghost:bg-bg-ghost/20 rounded font-bold">B</span>}
              {isItalic && <span className="px-2 py-1 bg-bg-amber/20 matrix:bg-bg-matrix/20 toxic:bg-bg-toxic/20 ghost:bg-bg-ghost/20 rounded italic">I</span>}
              {isUnderline && <span className="px-2 py-1 bg-bg-amber/20 matrix:bg-bg-matrix/20 toxic:bg-bg-toxic/20 ghost:bg-bg-ghost/20 rounded underline">U</span>}
            </div>
          )}
        </main>
        {/*<button className="btn btn-primary" disabled={saving} onClick={handleSave}>*/}
        {/*  {saving ? "Saving...\" : \"Save Changes\"}*/}
        {/*</button>*/}
      </div>
      <TerminalBox titleRef={titleRef} contentRef={contentRef} />
      <div className="absolute inset-0 scanlines pointer-events-none" />
      <div className={`absolute inset-0 ${theme === "amber" ? "glow_amber" : theme === "matrix" ? "glow_matrix" : theme === "toxic" ? "glow_toxic" : "glow_ghost"} pointer-events-none`} />
    </div>
  );

};
export default NoteDetailPage;