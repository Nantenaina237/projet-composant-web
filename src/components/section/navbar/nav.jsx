import { useState, useRef, useEffect } from 'react';
import { Search, User, Moon, Sun, X } from "lucide-react";
import logo from '../../../assets/color_logo_transparent.png';
import '../../../index.css';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { useTransformedData } from '../../../hooks/useTransformedData';

const Nav = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
    const [isSearchResultsOpen, setIsSearchResultsOpen] = useState(false);
    const [filteredResults, setFilteredResults] = useState([]);
    const [hoveredResultIndex, setHoveredResultIndex] = useState(-1);
    
    const profileMenuRef = useRef(null);
    const searchResultsRef = useRef(null);
    const searchInputRef = useRef(null);
    
    const navigate = useNavigate();
    const { isDarkMode, toggleTheme } = useTheme();
    const { Menu, Composants } = useTransformedData();

    // Filtrer les résultats en temps réel
    useEffect(() => {
        if (!searchQuery.trim()) {
            setFilteredResults([]);
            setIsSearchResultsOpen(false);
            return;
        }

        const query = searchQuery.toLowerCase();
        const results = [];

        // Rechercher dans toutes les catégories et sous-catégories
        Menu.forEach(category => {
            const matchingSubcategories = category.children.filter(subcategory =>
                subcategory.toLowerCase().includes(query)
            );

            if (matchingSubcategories.length > 0) {
                matchingSubcategories.forEach(subcategory => {
                    // Compter les composants dans cette sous-catégorie
                    const componentCount = Composants.filter(comp => {
                        const compName = Object.keys(comp)[0];
                        const compData = comp[compName][0];
                        return compData.category === category.name && 
                               compData.subcategory === subcategory;
                    }).length;

                    results.push({
                        type: 'subcategory',
                        category: category.name,
                        subcategory,
                        componentCount,
                        fullPath: `${category.name} > ${subcategory}`
                    });
                });
            }
        });

        // Rechercher aussi dans les noms de composants
        Composants.forEach(comp => {
            const compName = Object.keys(comp)[0];
            if (compName.toLowerCase().includes(query)) {
                const compData = comp[compName][0];
                results.push({
                    type: 'component',
                    name: compName,
                    category: compData.category,
                    subcategory: compData.subcategory
                });
            }
        });

        // Trier les résultats
        results.sort((a, b) => {
            // D'abord par type (sous-catégorie puis composant)
            if (a.type !== b.type) {
                return a.type === 'subcategory' ? -1 : 1;
            }
            // Puis alphabétiquement
            if (a.type === 'subcategory') {
                return a.subcategory.localeCompare(b.subcategory);
            }
            return a.name.localeCompare(b.name);
        });

        setFilteredResults(results);
        setIsSearchResultsOpen(results.length > 0);
    }, [searchQuery, Menu, Composants]);

    // Fermer les résultats quand on clique ailleurs
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
                setIsProfileMenuOpen(false);
            }
            if (searchResultsRef.current && 
                !searchResultsRef.current.contains(event.target) &&
                searchInputRef.current && 
                !searchInputRef.current.contains(event.target)) {
                setIsSearchResultsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
        };
    }, []);

    // Gérer la navigation avec le clavier
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (!isSearchResultsOpen || filteredResults.length === 0) return;

            switch (event.key) {
                case 'ArrowDown':
                    event.preventDefault();
                    setHoveredResultIndex(prev => 
                        prev < filteredResults.length - 1 ? prev + 1 : 0
                    );
                    break;
                case 'ArrowUp':
                    event.preventDefault();
                    setHoveredResultIndex(prev => 
                        prev > 0 ? prev - 1 : filteredResults.length - 1
                    );
                    break;
                case 'Enter':
                    event.preventDefault();
                    if (hoveredResultIndex >= 0 && hoveredResultIndex < filteredResults.length) {
                        handleResultClick(filteredResults[hoveredResultIndex]);
                    }
                    break;
                case 'Escape':
                    setIsSearchResultsOpen(false);
                    setSearchQuery('');
                    break;
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isSearchResultsOpen, filteredResults, hoveredResultIndex]);

    // Fonction pour gérer le clic sur un résultat
    const handleResultClick = (result) => {
        console.log('🎯 Résultat sélectionné:', result);
        
        // Envoyer un événement personnalisé à Principale.jsx
        window.dispatchEvent(new CustomEvent('navbar-search-select', {
            detail: {
                type: result.type, // 'subcategory' ou 'component'
                value: result.type === 'subcategory' ? result.subcategory : result.name
            }
        }));
        
        // Fermer les résultats
        setSearchQuery('');
        setIsSearchResultsOpen(false);
        setHoveredResultIndex(-1);
        
        // Faire défiler vers le haut
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const toggleProfileMenu = () => {
        setIsProfileMenuOpen(!isProfileMenuOpen);
    };

    const clearSearch = () => {
        setSearchQuery('');
        setFilteredResults([]);
        setIsSearchResultsOpen(false);
    };

    return (
        <header className="fixed top-0 left-64 right-0 h-16 bg-white dark:bg-[#1a1a1a] flex items-center justify-between px-6 shadow-md z-30 transition-colors duration-300 text-gray-800 dark:text-white">
            {/* Logo + barre de recherche */}
            <div className="flex items-center gap-6">
                 {/*  <img src={logo} alt="logo" className="h-10" /> */}
               
                
                {/* Barre de recherche améliorée */}
                <div className="relative" ref={searchResultsRef}>
                    <div className="relative w-70">
                        <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400 dark:text-gray-300" />
                        <input 
                            ref={searchInputRef}
                            type="text" 
                            placeholder="Search components..." 
                            value={searchQuery} 
                            onChange={(e) => {
                                setSearchQuery(e.target.value);
                                setHoveredResultIndex(-1);
                            }}
                            onFocus={() => {
                                if (filteredResults.length > 0) {
                                    setIsSearchResultsOpen(true);
                                }
                            }}
                            className="w-full pl-10 pr-10 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-[#262626] text-gray-800 dark:text-white transition-all duration-300" 
                        />
                        {searchQuery && (
                            <button
                                onClick={clearSearch}
                                className="absolute right-3 top-2.5 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        )}
                    </div>

                    {/* Résultats de recherche */}
                    {isSearchResultsOpen && filteredResults.length > 0 && (
                        <div className="absolute top-full left-0 right-0 mt-1 bg-white dark:bg-[#1a1a1a] rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 max-h-96 overflow-y-auto z-50">
                            <div className="p-2">
                                <div className="px-3 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                                    {filteredResults.length} résultat{filteredResults.length > 1 ? 's' : ''}
                                </div>
                                
                                {filteredResults.map((result, index) => (
                                    <div
                                        key={`${result.type}-${result.type === 'subcategory' ? result.subcategory : result.name}`}
                                        className={`px-3 py-3 rounded-lg cursor-pointer transition-colors ${
                                            hoveredResultIndex === index
                                                ? 'bg-blue-50 dark:bg-blue-900/30 border border-blue-100 dark:border-blue-800'
                                                : 'hover:bg-gray-50 dark:hover:bg-gray-800 border border-transparent'
                                        } ${index < filteredResults.length - 1 ? 'mb-1' : ''}`}
                                        onClick={() => handleResultClick(result)}
                                        onMouseEnter={() => setHoveredResultIndex(index)}
                                        onMouseLeave={() => setHoveredResultIndex(-1)}
                                    >
                                        {result.type === 'subcategory' ? (
                                            <div className="flex items-center justify-between">
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex items-center gap-2">
                                                        <div className="w-8 h-8 rounded-md bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
                                                            <span className="text-blue-600 dark:text-blue-300 text-xs font-semibold">
                                                                {result.category.charAt(0)}
                                                            </span>
                                                        </div>
                                                        <div className="flex-1 min-w-0">
                                                            <div className="font-medium text-gray-800 dark:text-white truncate">
                                                                {result.subcategory}
                                                            </div>
                                                            <div className="text-xs text-gray-500 dark:text-gray-400 truncate">
                                                                {result.category}
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xs px-2 py-1 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300">
                                                        {result.componentCount} composant{result.componentCount > 1 ? 's' : ''}
                                                    </span>
                                                    <svg 
                                                        className="w-4 h-4 text-gray-400" 
                                                        fill="none" 
                                                        stroke="currentColor" 
                                                        viewBox="0 0 24 24"
                                                    >
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                    </svg>
                                                </div>
                                            </div>
                                        ) : (
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-8 h-8 rounded-md bg-green-100 dark:bg-green-900 flex items-center justify-center">
                                                        <span className="text-green-600 dark:text-green-300 text-xs font-semibold">
                                                            C
                                                        </span>
                                                    </div>
                                                    <div>
                                                        <div className="font-medium text-gray-800 dark:text-white">
                                                            {result.name}
                                                        </div>
                                                        <div className="text-xs text-gray-500 dark:text-gray-400">
                                                            {result.category} • {result.subcategory}
                                                        </div>
                                                    </div>
                                                </div>
                                                <svg 
                                                    className="w-4 h-4 text-gray-400" 
                                                    fill="none" 
                                                    stroke="currentColor" 
                                                    viewBox="0 0 24 24"
                                                >
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                </svg>
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                            
                            {/* Instructions clavier (optionnel) */}
                            <div className="border-t border-gray-200 dark:border-gray-700 p-2">
                                <div className="text-xs text-gray-500 dark:text-gray-400 px-3 py-1">
                                    <span className="inline-flex items-center gap-1">
                                        <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-xs font-mono">↑↓</kbd>
                                        <span>pour naviguer</span>
                                    </span>
                                    <span className="mx-2">•</span>
                                    <span className="inline-flex items-center gap-1">
                                        <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-xs font-mono">↵</kbd>
                                        <span>pour sélectionner</span>
                                    </span>
                                    <span className="mx-2">•</span>
                                    <span className="inline-flex items-center gap-1">
                                        <kbd className="px-1.5 py-0.5 bg-gray-100 dark:bg-gray-800 rounded text-xs font-mono">esc</kbd>
                                        <span>pour fermer</span>
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Menu et boutons à droite */}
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
                        onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)} 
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
        </header>
    );
};

export default Nav;