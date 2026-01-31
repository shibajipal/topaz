import api from "../lib/axios";

/**
 * AUTH API FUNCTIONS
 * 
 * These functions communicate with the backend auth endpoints.
 * They return the token and user data on success.
 */

export const registerUser = async ({ username, password }) => {
    const res = await api.post("/auth/register", { username, password });
    return res.data;
};

export const loginUser = async ({ username, password }) => {
    const res = await api.post("/auth/login", { username, password });
    return res.data;
};

export const getCurrentUser = async () => {
    const res = await api.get("/auth/me");
    return res.data;
};
