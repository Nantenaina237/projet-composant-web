import { useState, useEffect } from 'react';
import { useTransformedData } from '../../hooks/useTransformedData';
import { useTheme } from '../context/ThemeContext';
import {Search} from "lucide-react";

const Sidebar = ({ 
    activeSubcategory, 
    setActiveSubcategory, 
    activePrincipale, 
    setActivePrincipale,
    searchTerm,
    setSearchTerm,
    favorites,
    toggleFavorite,
    composantsInSubcategory,
    setComposantsInSubcategory
}) => {
    const [expandedItems, setExpandedItems] = useState(() => Array(10).fill(false));
    const { Menu, Composants } = useTransformedData();
    const [filteredMenu, setFilteredMenu] = useState([]);
    const { isDarkMode } = useTheme();

    // Filtrer le menu selon la recherche avec tri alphabétique
    useEffect(() => {
        if (!searchTerm.trim()) {
            // Trier les catégories principales par ordre alphabétique
            const sortedMenu = [...Menu].sort((a, b) => 
                a.name.localeCompare(b.name, 'fr', { sensitivity: 'base' })
            );
            
            // Pour chaque catégorie, trier les sous-catégories
            sortedMenu.forEach(category => {
                if (category.children && category.children.length > 0) {
                    category.children.sort((a, b) => 
                        a.localeCompare(b, 'fr', { sensitivity: 'base' })
                    );
                }
            });
            
            setFilteredMenu(sortedMenu);
            return;
        }

        // Avec recherche
        const filtered = Menu.map(section => ({
            ...section,
            children: section.children
                .filter(child =>
                    child.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .sort((a, b) => a.localeCompare(b, 'fr', { sensitivity: 'base' }))
        }))
        .filter(section => section.children.length > 0)
        .sort((a, b) => a.name.localeCompare(b.name, 'fr', { sensitivity: 'base' }));

        setFilteredMenu(filtered);
    }, [Menu, searchTerm]);

    const toggleItem = index => {
        setExpandedItems(prev =>
            prev.map((val, i) => (i === index ? !val : val))
        );
    };

    // Fonction pour gérer le clic sur une sous-catégorie
    const handleSubcategoryClick = (subcategoryName) => {
        console.log('🎯 Sélection sous-catégorie:', subcategoryName);
        setActiveSubcategory(subcategoryName);
        setActivePrincipale('');
        
        // Filtrer les composants de cette sous-catégorie
        const filteredComposants = Composants.filter(composantObj => {
            const composantName = Object.keys(composantObj)[0];
            const composantData = composantObj[composantName][0];
            return composantData.subcategory === subcategoryName;
        })
        // Trier les composants par ordre alphabétique
        .sort((a, b) => {
            const nameA = Object.keys(a)[0];
            const nameB = Object.keys(b)[0];
            return nameA.localeCompare(nameB, 'fr', { sensitivity: 'base' });
        });
        
        setComposantsInSubcategory(filteredComposants);
        console.log(`📦 Composants dans ${subcategoryName}:`, filteredComposants.length);
    };

    // Fonction pour réinitialiser la sous-catégorie
    const handleBackToCategories = () => {
        setActiveSubcategory('');
        setComposantsInSubcategory([]);
        setActivePrincipale('');
    };

    const isFavorite = (componentName) => {
        return favorites.includes(componentName);
    };

    return (
        <aside className={`hidden md:block w-64 h-screen fixed left-0 top-0 overflow-y-auto shadow-xl border-r transition-colors duration-300 ${
            isDarkMode 
                ? 'bg-[#1a1a1a] text-white border-[#333333]' 
                : 'bg-[#145474] text-white border-[#1a6a9a]'
        }`}>
            <div className="p-6">
                <div className="mb-4">
                    
                    <h1 className="text-xl font-bold text-white mb-2"> Bibliothèque </h1>
                    

                    
                    {/* Barre de recherche */}
                    <div className="relative mb-3">
                        <Search className="absolute left-3 top-2.5 w-5 h-5 text-gray-400 dark:text-gray-300" strokeWidth={2} />
                        <input
                            type="text"
                            placeholder="Rechercher un composant..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full pl-10 pr-10 py-2 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-[#262626] text-gray-800 dark:text-white transition-all duration-300" 
                        />
                        {searchTerm && (
                            <button
                                onClick={() => setSearchTerm('')}
                                className="absolute right-3 top-2 text-gray-400 hover:text-gray-600"
                            >
                                ✕
                            </button>
                        )}
                        
                    </div>

                    {/* Navigation */}
                    {activeSubcategory && (
                        <div className="mb-3">
                            <button
                                onClick={handleBackToCategories}
                                className="flex items-center space-x-2.5 text-blue-300 hover:text-white mb-2" 
                            >
                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
                                </svg>
                                <span>Back to categories</span>
                            </button>
                           
                        </div>
                    )}

                    {/* Favoris */}
                    {favorites.length > 0 && !activeSubcategory && (
                        <div className="mb-3">
                            <h3 className="text-sm font-semibold text-blue-200 mb-1">
                                ⭐ Favoris
                            </h3>
                            <div className="space-y-0.5">
                                {favorites.map(fav => (
                                    <button
                                        key={fav}
                                        onClick={() => {
                                            setActivePrincipale(fav);
                                            setActiveSubcategory('');
                                        }}
                                        className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors ${
                                            activePrincipale === fav
                                                ? 'bg-blue-500 text-white'
                                                : 'text-blue-100 hover:bg-blue-600 hover:text-white'
                                        }`}
                                    >
                                        {fav}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <nav className="space-y-1">
                    {!activeSubcategory ? (
                        // Affichage des CATÉGORIES avec SOUS-CATÉGORIES (triées)
                        filteredMenu.map((category, index) => (
                            <div key={index} className="pb-1">
                                <div 
                                    className={`flex items-center justify-between cursor-pointer p-2.5 rounded-lg transition-colors ${
                                        isDarkMode 
                                            ? 'hover:bg-gray-700' 
                                            : 'hover:bg-blue-600'
                                    }`} 
                                    onClick={() => toggleItem(index)}
                                >
                                    <span className="font-medium text-white">{category.name}</span>
                                    {category.children.length > 0 && (
                                        <svg 
                                            width="16" 
                                            height="16" 
                                            viewBox="0 0 24 24" 
                                            fill="none" 
                                            stroke="currentColor" 
                                            className={`transform transition-transform ${
                                                expandedItems[index] ? 'rotate-90' : ''
                                            }`}
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"/>
                                        </svg>
                                    )}
                                </div>
                                
                                {expandedItems[index] && category.children.length > 0 && (
                                    <div className="ml-2 mt-1 space-y-0.5">
                                        {/* Les sous-catégories sont déjà triées dans le useEffect */}
                                        {category.children.map((subcategory, childIndex) => (
                                            <button
                                                key={childIndex}
                                                onClick={() => handleSubcategoryClick(subcategory)}
                                                className={`w-full text-left pl-6 pr-3 py-1.5 text-sm rounded-lg transition-colors flex items-center justify-between ${
                                                    activeSubcategory === subcategory
                                                        ? 'bg-blue-500 text-white font-medium border border-blue-300'
                                                        : `text-blue-100 hover:bg-blue-600 hover:text-white`
                                                }`} 
                                            >
                                                <span>{subcategory}</span>
                                                <span className={`text-xs px-2 py-0.5 rounded-full ${
                                                    isDarkMode 
                                                        ? 'bg-blue-300 text-blue-800' 
                                                        : 'bg-blue-200 text-blue-800'
                                                }`}>
                                                    {Composants.filter(comp => {
                                                        const compName = Object.keys(comp)[0];
                                                        const compData = comp[compName][0];
                                                        return compData.category === category.name && compData.subcategory === subcategory;
                                                    }).length}
                                                </span>
                                            </button>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ))
                    ) : (
                        // Affichage des COMPOSANTS dans la sous-catégorie sélectionnée (triés)
                        <div className="space-y-0.5">
                            {composantsInSubcategory.map((composantObj, index) => {
                                const composantName = Object.keys(composantObj)[0];
                                return (
                                    <button
                                        key={index}
                                        onClick={() => setActivePrincipale(composantName)}
                                        className={`w-full text-left px-3 py-1.5 text-sm rounded-lg transition-colors flex items-center justify-between ${
                                            activePrincipale === composantName
                                                ? 'bg-blue-500 text-white font-medium'
                                                : 'text-blue-100 hover:bg-blue-600 hover:text-white'
                                        }`} 
                                    >
                                        <span>{composantName}</span>
                                        {isFavorite(composantName) && (
                                            <span className="text-yellow-300 text-xs">★</span>
                                        )}
                                    </button>
                                );
                            })}
                            
                            {composantsInSubcategory.length === 0 && (
                                <div className="text-center text-blue-200 py-3">
                                    <p>Aucun composant dans cette sous-catégorie</p>
                                </div>
                            )}
                        </div>
                    )}
                </nav>

                {/* Statistiques */}
                <div className={`mt-4 pt-3 ${
                    isDarkMode ? 'border-t border-gray-600' : 'border-t border-blue-400'
                }`}>
                    <div className="text-xs text-blue-200 space-y-0.5">
                        {!activeSubcategory ? (
                            <>
                            </>
                        ) : (
                            <>
                                <div> Sous-catégorie: {activeSubcategory}</div>
                                <div> {composantsInSubcategory.length} composants</div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;