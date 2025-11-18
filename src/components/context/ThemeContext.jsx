import React, { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

export const ThemeProvider = ({ children }) => {
    const [isDarkMode, setIsDarkMode] = useState(() => {
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            return savedTheme === 'dark';
        }
        return window.matchMedia('(prefers-color-scheme: dark)').matches;
    });

    useEffect(() => {
        const root = document.documentElement;
        
        if (isDarkMode) {
            root.classList.add('dark');
            root.classList.remove('light');
            // Appliquer les couleurs CSS personnalisées
            root.style.setProperty('--bg-primary', '#0f172a');
            root.style.setProperty('--bg-surface', '#1e293b');
            root.style.setProperty('--text-primary', '#f1f5f9');
            root.style.setProperty('--border-color', '#334155');
        } else {
            root.classList.add('light');
            root.classList.remove('dark');
            // Appliquer les couleurs CSS personnalisées
            root.style.setProperty('--bg-primary', '#ffffff');
            root.style.setProperty('--bg-surface', '#f8fafc');
            root.style.setProperty('--text-primary', '#1f2937');
            root.style.setProperty('--border-color', '#e2e8f0');
        }
        
        localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    }, [isDarkMode]);

    const toggleTheme = () => {
        setIsDarkMode(prev => !prev);
    };

    return (
        <ThemeContext.Provider value={{ isDarkMode, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};