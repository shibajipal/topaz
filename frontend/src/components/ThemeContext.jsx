import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(
        localStorage.getItem("theme") || "amber"
    );

    useEffect(() => {
        localStorage.setItem("theme", theme);

        // remove all theme classes first
        document.documentElement.classList.remove(
            "amber",
            "toxic",
            "matrix",
            "ghost"
        );

        // add current theme
        document.documentElement.classList.add(theme);
    }, [theme]);

    return (
        <ThemeContext.Provider value={{ theme, setTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => useContext(ThemeContext);
