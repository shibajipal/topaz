import { useMutation, useQueryClient } from "@tanstack/react-query";
import { deleteNote } from "../api/notes.js";
import { toast } from "react-hot-toast";

const useDeleteNote = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteNote,
        onSuccess: () => {
            // Invalidate the notes query to trigger a refetch
            queryClient.invalidateQueries({ queryKey: ["notes"] });
            toast.success("Note successfully deleted!");
        },
        onError: (err) => {
            console.log(err);
            toast.error("Failed to delete the note!");
        },
    });
};

export default useDeleteNote;
