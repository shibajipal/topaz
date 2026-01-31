import React, { useState } from "react";
import { useNavigate } from "react-router";
import toast from "react-hot-toast";
import { useAuth } from "../components/AuthContext";
import { loginUser, registerUser } from "../api/auth";
import { useTheme } from "../components/ThemeContext";

/**
 * LOGIN PAGE
 * 
 * Features:
 * - Toggle between Login and Register modes
 * - Form validation
 * - Error handling with toast notifications
 * - CRT terminal aesthetic matching your app theme
 */
const LoginPage = () => {
    const [isRegister, setIsRegister] = useState(false);
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const { login } = useAuth();
    const navigate = useNavigate();
    const { theme } = useTheme();

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Validation
        if (!username.trim() || !password.trim()) {
            toast.error("Please fill in all fields");
            return;
        }

        if (isRegister && password !== confirmPassword) {
            toast.error("Passwords do not match");
            return;
        }

        if (password.length < 6) {
            toast.error("Password must be at least 6 characters");
            return;
        }

        setIsSubmitting(true);

        try {
            let data;
            if (isRegister) {
                data = await registerUser({ username, password });
                toast.success("Account created successfully!");
            } else {
                data = await loginUser({ username, password });
                toast.success("Welcome back!");
            }

            // Store token and user data, then redirect
            login(data.token, data.user);
            navigate("/");
        } catch (error) {
            const message = error.response?.data?.message || "Something went wrong";
            toast.error(message);
        } finally {
            setIsSubmitting(false);
        }
    };

    const toggleMode = () => {
        setIsRegister(!isRegister);
        setPassword("");
        setConfirmPassword("");
    };

    // Match the glow class based on theme
    const getGlowClass = () => {
        switch (theme) {
            case "matrix": return "glow_matrix";
            case "toxic": return "glow_toxic";
            case "ghost": return "glow_ghost";
            default: return "glow_amber";
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-4"
            style={{ backgroundColor: "var(--console-bg)" }}>

            {/* Login Card */}
            <div className="w-full max-w-md relative">
                {/* Terminal Header */}
                <div
                    className="border-2 px-4 py-2 flex items-center gap-2"
                    style={{
                        borderColor: "var(--console-color)",
                        backgroundColor: "rgba(0,0,0,0.3)"
                    }}
                >
                    <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: "var(--console-color)" }}
                    />
                    <span
                        className="font-mono text-sm tracking-wider"
                        style={{ color: "var(--console-color)" }}
                    >
                        THINKBOARD // {isRegister ? "REGISTER" : "LOGIN"}
                    </span>
                </div>

                {/* Form Container */}
                <div
                    className="border-2 border-t-0 p-8"
                    style={{
                        borderColor: "var(--console-color)",
                        backgroundColor: "rgba(0,0,0,0.2)"
                    }}
                >
                    {/* ASCII Art Logo */}
                    <pre
                        className="text-center mb-6 text-xs sm:text-sm font-mono leading-tight"
                        style={{ color: "var(--console-color)" }}
                    >
                        {`
████████╗ ██████╗ ██████╗  █████╗ ███████╗
╚══██╔══╝██╔═══██╗██╔══██╗██╔══██╗╚══███╔╝
   ██║   ██║   ██║██████╔╝███████║  ███╔╝ 
   ██║   ██║   ██║██╔═══╝ ██╔══██║ ███╔╝  
   ██║   ╚██████╔╝██║     ██║  ██║███████╗
   ╚═╝    ╚═════╝ ╚═╝     ╚═╝  ╚═╝╚══════╝
`}
                    </pre>

                    <form onSubmit={handleSubmit} className="space-y-5">
                        {/* Username Field */}
                        <div>
                            <label
                                className="block font-mono text-sm mb-2"
                                style={{ color: "var(--console-color)" }}
                            >
                                {">"} USERNAME
                            </label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full px-4 py-3 font-mono text-sm outline-none transition-all duration-200"
                                style={{
                                    backgroundColor: "rgba(0,0,0,0.4)",
                                    border: "1px solid var(--console-color)",
                                    color: "var(--console-color)",
                                }}
                                placeholder="Enter username..."
                                autoComplete="username"
                            />
                        </div>

                        {/* Password Field */}
                        <div>
                            <label
                                className="block font-mono text-sm mb-2"
                                style={{ color: "var(--console-color)" }}
                            >
                                {">"} PASSWORD
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 font-mono text-sm outline-none transition-all duration-200"
                                style={{
                                    backgroundColor: "rgba(0,0,0,0.4)",
                                    border: "1px solid var(--console-color)",
                                    color: "var(--console-color)",
                                }}
                                placeholder="Enter password..."
                                autoComplete={isRegister ? "new-password" : "current-password"}
                            />
                        </div>

                        {/* Confirm Password (Register only) */}
                        {isRegister && (
                            <div>
                                <label
                                    className="block font-mono text-sm mb-2"
                                    style={{ color: "var(--console-color)" }}
                                >
                                    {">"} CONFIRM PASSWORD
                                </label>
                                <input
                                    type="password"
                                    value={confirmPassword}
                                    onChange={(e) => setConfirmPassword(e.target.value)}
                                    className="w-full px-4 py-3 font-mono text-sm outline-none transition-all duration-200"
                                    style={{
                                        backgroundColor: "rgba(0,0,0,0.4)",
                                        border: "1px solid var(--console-color)",
                                        color: "var(--console-color)",
                                    }}
                                    placeholder="Confirm password..."
                                    autoComplete="new-password"
                                />
                            </div>
                        )}

                        {/* Submit Button */}
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full py-3 font-mono text-sm tracking-wider transition-all duration-200 hover:opacity-80 disabled:opacity-50"
                            style={{
                                backgroundColor: "var(--console-color)",
                                color: "var(--console-bg)",
                                border: "none"
                            }}
                        >
                            {isSubmitting
                                ? "PROCESSING..."
                                : isRegister
                                    ? "[ CREATE ACCOUNT ]"
                                    : "[ AUTHENTICATE ]"
                            }
                        </button>
                    </form>

                    {/* Toggle Mode */}
                    <div className="mt-6 text-center">
                        <button
                            onClick={toggleMode}
                            className="font-mono text-sm hover:underline transition-all duration-200"
                            style={{ color: "var(--console-color)", opacity: 0.7 }}
                        >
                            {isRegister
                                ? "> Already have an account? Login"
                                : "> New user? Create account"
                            }
                        </button>
                    </div>

                    {/* Decorative Terminal Line */}
                    <div
                        className="mt-6 pt-4 border-t font-mono text-xs text-center"
                        style={{
                            borderColor: "var(--console-color)",
                            color: "var(--console-color)",
                            opacity: 0.5
                        }}
                    >
                        SECURE CONNECTION ESTABLISHED // v1.0.0
                    </div>
                </div>
            </div>

            {/* CRT Effects */}
            <div className="absolute inset-0 scanlines pointer-events-none" />
            <div className={`absolute inset-0 ${getGlowClass()} pointer-events-none`} />
        </div>
    );
};

export default LoginPage;
