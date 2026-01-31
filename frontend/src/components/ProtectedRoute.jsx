import { Navigate, useLocation } from "react-router";
import { useAuth } from "./AuthContext";

/**
 * PROTECTED ROUTE COMPONENT
 * 
 * This is a wrapper that protects routes from unauthenticated access.
 * 
 * How it works:
 * 1. Check if user is authenticated
 * 2. If loading (checking token), show loading state
 * 3. If not authenticated, redirect to /login
 * 4. If authenticated, render the children (the actual page)
 * 
 * Usage in App.jsx:
 * <Route path="/" element={<ProtectedRoute><HomePage /></ProtectedRoute>} />
 */
const ProtectedRoute = ({ children }) => {
    const { isAuthenticated, isLoading } = useAuth();
    const location = useLocation();

    // While checking authentication status, show loading
    if (isLoading) {
        return (
            <div
                className="min-h-screen flex items-center justify-center"
                style={{ backgroundColor: "var(--console-bg)" }}
            >
                <div
                    className="font-mono text-lg animate-pulse"
                    style={{ color: "var(--console-color)" }}
                >
                    AUTHENTICATING...
                </div>
            </div>
        );
    }

    // If not authenticated, redirect to login
    // We save the current location so we can redirect back after login
    if (!isAuthenticated) {
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // User is authenticated, render the protected content
    return children;
};

export default ProtectedRoute;
