import { useState, useRef, useEffect} from 'react';
import {Search, User, Moon, Sun } from "lucide-react";
import logo from '../../../assets/color_logo_transparent.png';
import '../../../index.css';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';

const Nav = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
    const profileMenuRef = useRef(null);
    const navigate = useNavigate();
    const { isDarkMode, toggleTheme } = useTheme();

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
                setIsProfileMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    const toggleProfileMenu = () => {
        setIsProfileMenuOpen(!isProfileMenuOpen);
    };

    return (
        <header className="bg-white dark:bg-[#1a1a1a] px-6 py-4 flex items-center justify-between transition-colors duration-300 text-gray-800 dark:text-white" style={{boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)', zIndex: 10}}>
            
            
            <div className="flex flex-1 items-center justify-between">
                <div className="flex items-center gap-10">
                    <div className="items-center space-x-4">
                        <div className="items-center space-x-2">
                            <img src={logo} alt="logo" className="h-10" />
                        </div>
                    </div>
                    
                    <div className="flex-1">
                        <div className="chercher relative w-full max-w-md">
                            <Search className="absolute left-1 top-2.5 w-5 h-5 text-gray-400 dark:text-gray-300" strokeWidth={2} />
                            <input 
                                type="text" 
                                placeholder="Search components..." 
                                value={searchQuery} 
                                onChange={(e) => setSearchQuery(e.target.value)} 
                                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-[#262626] text-gray-800 dark:text-white transition-all duration-300" 
                            />

                            
                        </div>
                    </div>
                </div>
                
                <nav className="flex items-center space-x-4">
                    <a href="#" className="text-gray-700 dark:text-gray-200 font-medium hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200">Documents</a>
                    <a href="#" className="text-gray-700 dark:text-gray-200 font-medium hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200">Get start</a>
                    <a href="#" className="text-gray-700 dark:text-gray-200 font-medium hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200">About</a>
                    <a href="#" className="text-gray-700 dark:text-gray-200 font-medium hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200">Help</a>
                    
                    {/* Bouton Dark/Light Mode */}
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded-lg bg-gray-100 dark:bg-[#262626] hover:bg-primary-100 dark:hover:bg-primary-800 border border-gray-200 dark:border-gray-600 transition-all duration-300 hover:scale-105"
                        title={isDarkMode ? "Passer en mode clair" : "Passer en mode sombre"}
                    >
                        {isDarkMode ? (
                            <Sun size={18} className="text-yellow-400" />
                        ) : (
                            <Moon size={18} className="text-primary-600" />
                        )}
                    </button>

                    {/* Menu Profil */}
                    <div className="relative" ref={profileMenuRef}>
                        <button 
                            onClick={toggleProfileMenu} 
                            className="flex items-center space-x-2 focus:outline-none" 
                            aria-haspopup="true" 
                            aria-expanded={isProfileMenuOpen}
                        >
                            <div className="w-8 h-8 bg-primary-100 dark:bg-primary-800 rounded-full flex items-center justify-center transition-colors duration-300 hover:bg-primary-200 dark:hover:bg-primary-700">
                                <User size={18} strokeWidth={2} className="text-primary-600 dark:text-primary-300" />
                            </div>
                            <svg 
                                className={`w-4 h-4 text-primary-600 dark:text-primary-300 transform transition-transform duration-200 ${isProfileMenuOpen ? 'rotate-180' : ''}`} 
                                fill="none" 
                                stroke="currentColor" 
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                            </svg>
                        </button>
                        
                        {isProfileMenuOpen && (
                            <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-[#1a1a1a] rounded-lg shadow-lg py-1 z-50 border border-gray-200 dark:border-gray-600 transition-colors duration-300">
                                <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-600">
                                    <p className="text-sm font-medium text-gray-800 dark:text-white">John Doe</p>
                                    <p className="text-xs text-primary-600 dark:text-primary-400">john.doe@example.com</p>
                                </div>
                                <a 
                                    href="#" 
                                    className="block px-4 py-2 text-sm text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors duration-150" 
                                    onClick={() => navigate("/")}
                                >
                                    Sign out
                                </a>
                            </div>
                        )}
                    </div>
                </nav>
            </div>
        </header>
    );
};

export default Nav;