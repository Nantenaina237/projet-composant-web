import { useState, useEffect } from 'react';
import '../../index.css';
import { useTransformedData } from '../../hooks/useTransformedData';
import Sidebar from '../Sidebar/Sidebar';
import Nav from '../Nav/Nav'; // Importez le Nav
import { useTheme } from '../context/ThemeContext';

const Principale = () => {
    const [copyStatus, setCopyStatus] = useState('');
    const [activeTab, setActiveTab] = useState('HTML');
    const [activePrincipale, setActivePrincipale] = useState('');
    const [searchQuery, setSearchQuery] = useState(''); // Renommé de searchTerm à searchQuery
    const [searchResults, setSearchResults] = useState([]);
    const [favorites, setFavorites] = useState([]);
    const [activeSubcategory, setActiveSubcategory] = useState('');
    const [composantsInSubcategory, setComposantsInSubcategory] = useState([]);

    const { Menu, Composants, loading, error, refetch } = useTheme();

    // Charger les favoris depuis le localStorage
    useEffect(() => {
        const savedFavorites = localStorage.getItem('componentFavorites');
        if (savedFavorites) {
            setFavorites(JSON.parse(savedFavorites));
        }
    }, []);

    // Sauvegarder les favoris
    useEffect(() => {
        localStorage.setItem('componentFavorites', JSON.stringify(favorites));
    }, [favorites]);

    // Filtrer les composants par sous-catégorie
    useEffect(() => {
        if (activeSubcategory) {
            const filtered = Composants.filter(composantObj => {
                const composantName = Object.keys(composantObj)[0];
                const composantData = composantObj[composantName][0];
                return composantData.subcategory === activeSubcategory;
            });
            setComposantsInSubcategory(filtered);
        }
    }, [activeSubcategory, Composants]);

    // Recherche globale des composants
    useEffect(() => {
        if (!searchQuery.trim()) {
            setSearchResults([]);
            return;
        }

        const results = Composants.filter(composantObj => {
            const composantName = Object.keys(composantObj)[0];
            const composantData = composantObj[composantName][0];
            
            return (
                composantName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                composantData.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                composantData.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
                composantData.subcategory.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }).map(composantObj => {
            const composantName = Object.keys(composantObj)[0];
            const composantData = composantObj[composantName][0];
            
            return {
                name: composantName,
                category: composantData.category,
                subcategory: composantData.subcategory,
                description: composantData.description,
                data: composantData
            };
        });

        setSearchResults(results);
    }, [searchQuery, Composants]);

    const handleSearchResultClick = (result) => {
        setActivePrincipale(result.name);
        setActiveSubcategory(result.subcategory);
        
        // Filtrer les composants pour la sous-catégorie
        const filteredComposants = Composants.filter(composantObj => {
            const composantName = Object.keys(composantObj)[0];
            const composantData = composantObj[composantName][0];
            return composantData.subcategory === result.subcategory;
        });
        setComposantsInSubcategory(filteredComposants);
    };

    const handleCopy = async (codeSnippet) => {
        try {
            const snippetObj = codeSnippet.find(obj => obj.hasOwnProperty(activeTab));
            const codeToCopy = snippetObj ? snippetObj[activeTab] : '';
            
            console.log('📋 Copie du code:', {
                activeTab,
                codeLength: codeToCopy.length
            });
            
            if (codeToCopy) {
                await navigator.clipboard.writeText(codeToCopy);
                setCopyStatus('✅ Copié !');
                setTimeout(() => setCopyStatus(''), 2000);
            } else {
                setCopyStatus('❌ Aucun code');
                setTimeout(() => setCopyStatus(''), 2000);
            }
        } catch (err) {
            console.error('Erreur lors de la copie:', err);
            setCopyStatus('❌ Erreur');
            setTimeout(() => setCopyStatus(''), 2000);
        }
    };

    const toggleFavorite = (componentName) => {
        console.log('⭐ Toggle favoris:', componentName);
        setFavorites(prev => {
            if (prev.includes(componentName)) {
                return prev.filter(name => name !== componentName);
            } else {
                return [...prev, componentName];
            }
        });
    };

    const isFavorite = (componentName) => {
        return favorites.includes(componentName);
    };

    const getComponentNames = () => {
        return Composants.map(comp => Object.keys(comp)[0]);
    };

    const getActiveComponentData = () => {
        if (!activePrincipale) return null;
        
        const dataObject = Composants.find(obj => obj[activePrincipale]);
        const componentData = dataObject ? dataObject[activePrincipale][0] : null;
        
        return componentData;
    };

    // ... (le reste du code reste inchangé, gardez toutes les autres fonctions)

    return (
        <div className="flex flex-col min-h-screen">
            {/* Nav avec barre de recherche */}
            <Nav 
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                searchResults={searchResults}
                onSearchResultClick={handleSearchResultClick}
            />

            <div className="flex flex-1">
                {/* Sidebar fixe */}
                <Sidebar
                    activeSubcategory={activeSubcategory}
                    setActiveSubcategory={setActiveSubcategory}
                    activePrincipale={activePrincipale}
                    setActivePrincipale={setActivePrincipale}
                    favorites={favorites}
                    toggleFavorite={toggleFavorite}
                    composantsInSubcategory={composantsInSubcategory}
                    setComposantsInSubcategory={setComposantsInSubcategory}
                    menuData={Menu}
                />

                {/* Contenu principal avec défilement */}
                <main className={`flex-1 overflow-y-auto ml-80 transition-colors duration-300 ${
                    isDarkMode ? 'bg-[#0d0d0d] text-white' : 'bg-[#C8DDE7] text-gray-800'
                }`}>
                    {/* ... (le reste du contenu principal reste inchangé) */}
                </main>
            </div>
        </div>
    );
};

export default Principale;