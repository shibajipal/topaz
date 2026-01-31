import { useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "../lib/axios.js";
import { toast } from "react-hot-toast";

const useUpdateNote = () => {
    const queryClient = useQueryClient();

    return useMutation({
        // mutationFn receives only ONE argument, so we destructure from an object
        mutationFn: async ({ noteId, updatedNote }) => {
            const { data } = await axios.put(`/notes/${noteId}`, updatedNote);
            return data;
        },
        onSuccess: () => {
            // Invalidate the notes query to trigger a refetch
            queryClient.invalidateQueries({ queryKey: ["notes"] });
           
        },
        onError: (err) => {
            console.log(err);
            toast.error("Something went wrong!");
        },
    });
};

export default useUpdateNote;
