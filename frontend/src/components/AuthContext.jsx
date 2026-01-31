import { createContext, useContext, useState, useEffect } from "react";
import { getCurrentUser } from "../api/auth";

/**
 * AUTH CONTEXT
 * 
 * This provides authentication state and functions to the entire app.
 * 
 * Key concepts:
 * - `user`: The currently logged-in user (null if not logged in)
 * - `isAuthenticated`: Boolean to quickly check if user is logged in
 * - `isLoading`: True while checking if user is already logged in (on app start)
 *  `login()`: Called after successful login to set user state
 * - `logout()`: Clears user state and token
 * 
 * PERSISTENCE:
 * - Token is stored in localStorage so it survives page refreshes
 * - On app load, we check if a token exists and validate it
 * - This keeps the user logged in until they logout or token expires
 */

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [isLoading, setIsLoading] = useState(true);

    // Check for existing session on app load
    useEffect(() => {
        checkAuth();
    }, []);

    /**
     * Check if user is already logged in
     * This runs when the app first loads
     */
    const checkAuth = async () => {
        const token = localStorage.getItem("token");

        if (!token) {
            // No token found, user is not logged in
            setIsLoading(false);
            return;
        }

        try {
            // Verify token is still valid by calling /auth/me
            const data = await getCurrentUser();
            setUser(data.user);
        } catch (error) {
            // Token is invalid/expired, clear it
            console.log("Session expired, clearing token");
            localStorage.removeItem("token");
            localStorage.removeItem("user");
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Login - Called after successful login/register
     * Stores token and user data
     */
    const login = (token, userData) => {
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(userData));
        setUser(userData);
    };

    /**
     * Logout - Clears all auth data
     */
    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        setUser(null);
    };

    // Compute isAuthenticated from user state
    const isAuthenticated = !!user;

    return (
        <AuthContext.Provider value={{
            user,
            isAuthenticated,
            isLoading,
            login,
            logout
        }}>
            {children}
        </AuthContext.Provider>
    );
}

/**
 * Custom hook to use auth context
 * Usage: const { user, login, logout } = useAuth();
 */
export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
}
