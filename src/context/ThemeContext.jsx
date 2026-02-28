import { createContext, useState, useEffect, useContext } from 'react';

const ThemeContext = createContext();

export function ThemeProvider({ children }) {
    const [isDarkMode, setIsDarkMode] = useState(true); // Default to dark mode

    // Load user's preference from localStorage on mount
    useEffect(() => {
        const savedTheme = localStorage.getItem('sustainability-theme');
        if (savedTheme === 'light') {
            setIsDarkMode(false);
            document.body.classList.add('light-mode');
        } else {
            setIsDarkMode(true);
            document.body.classList.remove('light-mode');
        }
    }, []);

    const toggleTheme = () => {
        setIsDarkMode((prevMode) => {
            const newMode = !prevMode;
            if (newMode) {
                document.body.classList.remove('light-mode');
                localStorage.setItem('sustainability-theme', 'dark');
            } else {
                document.body.classList.add('light-mode');
                localStorage.setItem('sustainability-theme', 'light');
            }
            return newMode;
        });
    };

    return (
        <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
}

export function useTheme() {
    return useContext(ThemeContext);
}
