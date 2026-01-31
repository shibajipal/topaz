import { NotebookIcon } from "lucide-react";
import { Link } from "react-router";

const NotesNotFound = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16 space-y-6 max-w-md mx-auto text-center" >
      <div className="bg-text-amber matrix:bg-text-matrix toxic:bg-text-toxic ghost:bg-text-ghost rounded-full p-8" >
        <NotebookIcon className="size-10 text-bg-amber matrix:text-bg-matrix toxic:text-bg-toxic ghost:text-bg-ghost" />
      </div>
      <h3 className="text-2xl font-bold">No notes yet</h3>
      <p className="text-base-content/70">
        Ready to organize your thoughts? Create your first note to get started on your journey.
      </p>
      <Link to="/create" className="btn text-bg-amber  matrix:text-bg-matrix  toxic:text-bg-toxic ghost:text-bg-ghost  bg-text-amber matrix:bg-text-matrix toxic:bg-text-toxic ghost:bg-text-ghost ">
        Create Your First Note
      </Link>
    </div>
  );
};
export default NotesNotFound;