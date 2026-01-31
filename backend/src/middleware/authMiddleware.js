import jwt from "jsonwebtoken";

/**
 * AUTH MIDDLEWARE
 * 
 * This middleware protects routes by checking for a valid JWT token.
 * 
 * How it works:
 * 1. Client sends request with "Authorization: Bearer <token>" header
 * 2. Middleware extracts and verifies the token
 * 3. If valid, attaches user info to req.user and allows request through
 * 4. If invalid/missing, returns 401 Unauthorized
 * 
 * Usage: Add this middleware to any route you want to protect
 * Example: router.get("/protected", authMiddleware, protectedController)
 */
const authMiddleware = (req, res, next) => {
    try {
        // Get token from Authorization header
        // Format: "Bearer eyJhbGciOi..."
        const authHeader = req.headers.authorization;

        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({ message: "No token provided" });
        }

        // Extract the token (remove "Bearer " prefix)
        const token = authHeader.split(" ")[1];

        // Verify the token using the same secret used to create it
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Attach user info to request object for use in route handlers
        req.user = decoded;

        // Continue to the next middleware/route handler
        next();
    } catch (err) {
        // Token is invalid or expired
        if (err.name === "TokenExpiredError") {
            return res.status(401).json({ message: "Token expired" });
        }
        return res.status(401).json({ message: "Invalid token" });
    }
};

export default authMiddleware;
