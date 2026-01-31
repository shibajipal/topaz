import User from "../../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

/**
 * REGISTER - Create a new user account
 * 
 * Flow:
 * 1. Check if username already exists
 * 2. Hash the password (never store plain text!)
 * 3. Save user to database
 * 4. Generate JWT token for automatic login after registration
 */
export async function register(req, res) {
    try {
        const { username, password } = req.body;

        // Validate input
        if (!username || !password) {
            return res.status(400).json({ message: "Username and password are required" });
        }

        if (password.length < 6) {
            return res.status(400).json({ message: "Password must be at least 6 characters" });
        }

        // Check if user already exists
        const existingUser = await User.findOne({ username });
        if (existingUser) {
            return res.status(400).json({ message: "Username already taken" });
        }

        // Hash password - bcrypt adds a "salt" automatically which makes each hash unique
        // The "10" is the salt rounds - higher = more secure but slower
        const hashedPassword = await bcrypt.hash(password, 10);

        // Create and save new user
        const user = new User({
            username,
            password: hashedPassword
        });
        await user.save();

        // Generate JWT token
        // This token contains the user's ID and expires in 7 days
        const token = jwt.sign(
            { userId: user._id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.status(201).json({
            message: "User registered successfully",
            token,
            user: {
                id: user._id,
                username: user.username
            }
        });
    } catch (err) {
        console.error("Register error:", err);
        res.status(500).json({ message: "Internal server error" });
    }
}

/**
 * LOGIN - Authenticate existing user
 * 
 * Flow:
 * 1. Find user by username
 * 2. Compare provided password with stored hash
 * 3. If match, generate and return JWT token
 */
export async function login(req, res) {
    try {
        const { username, password } = req.body;

        // Validate input
        if (!username || !password) {
            return res.status(400).json({ message: "Username and password are required" });
        }

        // Find user
        const user = await User.findOne({ username });
        if (!user) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Compare passwords - bcrypt.compare handles the hashing internally
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Generate JWT token
        const token = jwt.sign(
            { userId: user._id, username: user.username },
            process.env.JWT_SECRET,
            { expiresIn: "7d" }
        );

        res.json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                username: user.username
            }
        });
    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ message: "Internal server error" });
    }
}

/**
 * GET CURRENT USER - Verify token and return user data
 * 
 * This is useful for checking if a stored token is still valid
 * when the user returns to the app
 */
export async function getCurrentUser(req, res) {
    try {
        // req.user is set by the auth middleware
        const user = await User.findById(req.user.userId).select("-password");
        if (!user) {
            return res.status(404).json({ message: "User not found" });
        }

        res.json({
            user: {
                id: user._id,
                username: user.username
            }
        });
    } catch (err) {
        console.error("Get current user error:", err);
        res.status(500).json({ message: "Internal server error" });
    }
}
