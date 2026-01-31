import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "../lib/axios.js";
import { toast } from "react-hot-toast";

const useCreateNote = () => {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (newNote) => {
            const { data } = await axios.post("/notes", newNote);
            return data;
        },
        onSuccess: () => {
            // Invalidate the notes query to trigger a refetch
            queryClient.invalidateQueries({ queryKey: ["notes"] });
            toast.success("Note successfully created!");
        },
        onError: (err) => {
            console.log(err);
            toast.error("Something went wrong!");
        },
    });
};

export default useCreateNote;
