import { PenSquareIcon, Trash2Icon } from "lucide-react";
import { Link } from "react-router";
import { formatDate } from "../lib/utils";
import useDeleteNote from "../hooks/useDeleteNote.js";

const NoteCard = ({ note }) => {
  const { mutate: deleteNote } = useDeleteNote();

  const handleDelete = (e, id) => {
    e.preventDefault();
    if (!window.confirm("Are you sure you want to delete this note?")) return;

    deleteNote(id);
  };
  return (
    <Link
      to={`/note/${note._id}`}
      className="card rounded-none bg-bg-amber matrix:bg-bg-matrix toxic:bg-bg-toxic ghost:bg-bg-ghost hover:shadow-lg hover:bg-white/10 duration-200
      border-b-[0.5px] border-solid border-white/10 "


    >
      <div className="card-body pt-[28px] pb-[28px]">
        <h3 className="card-title py-0 text-[24px] color-black  ml-4 text-text-amber matrix:text-text-matrix toxic:text-text-toxic ghost:text-text-ghost">{note.title}</h3>
        <p className="text-text-amber/60 matrix:text-text-matrix/60 toxic:text-text-toxic/60 ghost:text-text-ghost/60 text-[13px] line-clamp-4 mt-2 ml-4 font-sans">{note.content}</p>
        <div className="card-actions justify-between items-center mb-0 ml-4 mt-2">
          <span className="text-[12px] text-text-amber/50 matrix:text-text-matrix/50 toxic:text-text-toxic/50 ghost:text-text-ghost/50">
            {formatDate(new Date(note.createdAt))}
          </span>
        </div>
      </div>
    </Link>
  );
};

export default NoteCard
