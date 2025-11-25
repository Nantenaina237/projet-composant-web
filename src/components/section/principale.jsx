import { useState, useEffect } from 'react';
import '../../index.css';
import { useTransformedData } from '../../hooks/useTransformedData';
import Sidebar from '../Sidebar/Sidebar';
import { useTheme } from '../context/ThemeContext';
import { CodeSquare } from "lucide-react";

const Principale = () => {
    const [copyStatus, setCopyStatus] = useState('');
    const [activeTab, setActiveTab] = useState('HTML');
    const [activePrincipale, setActivePrincipale] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [favorites, setFavorites] = useState([]);
    const [activeSubcategory, setActiveSubcategory] = useState('');
    const [composantsInSubcategory, setComposantsInSubcategory] = useState([]);

    const { Menu, Composants, loading, error, refetch } = useTransformedData();
    const { isDarkMode } = useTheme();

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

    const renderCodePreview = (codeSnippet) => {
        if (!codeSnippet || !Array.isArray(codeSnippet)) {
            return (
                <div className="bg-gray-900 rounded-lg overflow-hidden mb-6">
                    <div className="p-4 text-red-400">
                        Aucun code disponible pour ce composant
                    </div>
                </div>
            );
        }

        const snippetObj = codeSnippet.find(obj => obj && obj.hasOwnProperty(activeTab));
        const rawCode = snippetObj ? snippetObj[activeTab] : `// Aucun code ${activeTab} disponible`;
        
        // Nettoyer le code : supprimer tous les espaces vides à la fin
        const cleanedCode = rawCode.replace(/\s+$/, '');
        const lines = cleanedCode.split('\n');
        
        return (
            <div className="bg-gray-900 rounded-lg overflow-hidden mb-6 border border-gray-700">
                <div className="flex flex-wrap items-center justify-between border-b border-gray-700 bg-gray-800">
                    <div className="flex">
                        {['HTML', 'REACT', 'VUE', 'ANGULAR'].map(lang => (
                            <button
                                key={lang}
                                className={`px-4 py-3 text-sm font-medium transition-colors ${
                                    activeTab === lang 
                                        ? 'bg-gray-900 text-white border-b-2 border-blue-500' 
                                        : 'text-gray-300 hover:text-white hover:bg-gray-700'
                                }`}
                                onClick={() => setActiveTab(lang)}
                            >
                                {lang}
                            </button>
                        ))}
                    </div>
                    
                    <div className="flex items-center space-x-3 px-4">
                        <span className="text-xs text-gray-400">
                            {activeTab} • {lines.length} lignes
                        </span>
                        <button 
                            className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded text-sm"
                            onClick={() => handleCopy(codeSnippet)}
                        >
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"></path>
                            </svg>
                            <span>{copyStatus || 'Copier'}</span>
                        </button>
                    </div>
                </div>
                
                {/* Conteneur principal avec défilement */}
                <div className="flex max-h-96 overflow-auto bg-gray-900">
                    {/* Colonne des numéros de ligne */}
                    <div className="sticky left-0 bg-gray-900 text-gray-500 text-right py-4 text-xs border-r border-gray-700">
                        <div className="px-3 space-y-0.5">
                            {lines.map((_, i) => (
                                <div key={i} className="leading-6 font-mono select-none">
                                    {i + 1}
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    {/* Contenu du code */}
                    <div className="flex-1 min-w-0">
                        <pre className="p-4 text-green-400 text-sm font-mono">
                            <code className="block whitespace-pre">
                                {cleanedCode}
                            </code>
                        </pre>
                    </div>
                </div>
            </div>
        );
    };

    const renderComponentView = (view, name, componentData) => {
        // Déterminer le type de composant
        const hasReact = componentData?.codeSnippet?.find(obj => obj.REACT && !obj.REACT.includes('non disponible'));
        const hasHTML = componentData?.codeSnippet?.find(obj => obj.HTML && !obj.HTML.includes('non disponible'));
        
        const componentType = hasReact ? 'REACT' : hasHTML ? 'HTML' : 'AUCUN';

        return (
            <div className={`border-2 border-dashed rounded-xl p-6 mb-6 bg-gradient-to-br ${
                isDarkMode 
                    ? 'border-gray-600 from-gray-800 to-gray-900' 
                    : 'border-blue-200 from-blue-50 to-white'
            }`}>
                <div className="flex items-center justify-between mb-4">
                    <h3 className={`text-lg font-semibold ${
                        isDarkMode ? 'text-white' : 'text-gray-800'
                    }`}>
                        Aperçu Live 
                        <span className={`text-sm font-normal ml-2 px-2 py-1 rounded ${
                            componentType === 'REACT' ? 'bg-blue-100 text-blue-800' :
                            componentType === 'HTML' ? 'bg-green-100 text-green-800' :
                            'bg-gray-100 text-gray-800'
                        }`}>
                            {componentType === 'REACT' ? '⚛️ REACT' : 
                             componentType === 'HTML' ? '🌐 HTML' : 
                             '📝 AUCUN CODE'}
                        </span>
                    </h3>
                    <div className="flex items-center space-x-2">
                        <span className={`text-xs px-2 py-1 rounded ${
                            isDarkMode 
                                ? 'bg-blue-900 text-blue-200' 
                                : 'bg-blue-100 text-blue-800'
                        }`}>
                            {componentData?.subcategory}
                        </span>
                        <button
                            onClick={() => toggleFavorite(name)}
                            className={`p-1 rounded-full transition-colors ${
                                isDarkMode 
                                    ? 'hover:bg-yellow-900' 
                                    : 'hover:bg-yellow-100'
                            }`}
                        >
                            {isFavorite(name) ? (
                                <span className="text-yellow-500">★</span>
                            ) : (
                                <span className={isDarkMode ? 'text-gray-400' : 'text-gray-400'}>☆</span>
                            )}
                        </button>
                    </div>
                </div>
                
                <div className={`flex justify-center items-center min-h-[200px] rounded-lg p-6 ${
                    isDarkMode ? 'bg-gray-700' : 'bg-white'
                }`}>
                    {view || (
                        <div className={`text-center ${
                            isDarkMode ? 'text-red-400' : 'text-red-500'
                        }`}>
                            <div className="text-4xl mb-2">⚠️</div>
                            <p>Aucun aperçu disponible</p>
                            <p className="text-sm mt-2">Le composant ne contient pas de code exécutable</p>
                        </div>
                    )}
                </div>
            </div>
        );
    };

    if (loading) {
        return (
            <div className="flex">
                <aside className="w-64 min-h-screen p-6 bg-white shadow-lg">
                    <div className="animate-pulse space-y-4">
                        {[1, 2, 3, 4, 5].map(i => (
                            <div key={i}>
                                <div className="h-4 bg-gray-200 rounded mb-2"></div>
                                <div className="h-3 bg-gray-200 rounded ml-4"></div>
                            </div>
                        ))}
                    </div>
                </aside>
                <main className={`flex-1 p-8 ml-80 ${
                    isDarkMode ? 'bg-[#0d0d0d]' : 'bg-[#C8DDE7]'
                }`}>
                    <div className="animate-pulse">
                        <div className="h-8 bg-gray-200 rounded mb-4 w-1/3"></div>
                        <div className="h-4 bg-gray-200 rounded mb-2"></div>
                        <div className="h-4 bg-gray-200 rounded mb-2 w-2/3"></div>
                    </div>
                </main>
            </div>
        );
    }

    if (error) {
        return (
            <div className={`flex items-center justify-center min-h-screen ${
                isDarkMode ? 'bg-[#0d0d0d] text-white' : 'bg-[#C8DDE7] text-gray-800'
            }`}>
                <div className="text-center max-w-md">
                    <div className="text-red-500 text-6xl mb-4">⚠️</div>
                    <h2 className="text-xl font-bold mb-2">Erreur de chargement</h2>
                    <p className="mb-4">{error}</p>
                    <button
                        onClick={refetch}
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                    >
                        Réessayer
                    </button>
                </div>
            </div>
        );
    }

    const activeComponentData = getActiveComponentData();

    return (
        <div className="flex min-h-screen">
            {/* Sidebar fixe */}
            <Sidebar
                activeSubcategory={activeSubcategory}
                setActiveSubcategory={setActiveSubcategory}
                activePrincipale={activePrincipale}
                setActivePrincipale={setActivePrincipale}
                searchTerm={searchTerm}
                setSearchTerm={setSearchTerm}
                favorites={favorites}
                toggleFavorite={toggleFavorite}
                composantsInSubcategory={composantsInSubcategory}
                setComposantsInSubcategory={setComposantsInSubcategory}
                menuData={Menu}
            />

            {/* Contenu principal avec défilement */}
            <main className={`flex-1 overflow-y-auto ml-64 mt-16 transition-colors duration-300 ${
                isDarkMode ? 'bg-[#0d0d0d] text-white' : 'bg-[#C8DDE7] text-gray-800'
            }`}>
                <div className="p-8">
                    {activeSubcategory && !activePrincipale ? (
                        // Vue des composants d'une sous-catégorie
                        <div className="max-w-6xl mx-auto">
                            <div className="mb-8">
                                <div className="flex items-center space-x-4 mb-4">
                                    <div className={`h-6 border-l ${
                                        isDarkMode ? 'border-gray-600' : 'border-gray-300'
                                    }`}></div>
                                     <h1 className="text-2xl font-bold mb-4 text-primary-600 ">
                                         {activeSubcategory}
                                    </h1>
                                </div>
                                
                                <p className={isDarkMode ? 'text-gray-300 mb-6' : 'text-gray-600 mb-6'}>
                                    {composantsInSubcategory.length} composant(s) disponible(s) dans cette sous-catégorie
                                </p>
                            </div>

                            {composantsInSubcategory.length > 0 ? (
                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {composantsInSubcategory.map((composantObj, index) => {
                                        const composantName = Object.keys(composantObj)[0];
                                        const composantData = composantObj[composantName][0];
                                        const hasReact = composantData.codeSnippet?.find(obj => obj.REACT && !obj.REACT.includes('non disponible'));
                                        const hasHTML = composantData.codeSnippet?.find(obj => obj.HTML && !obj.HTML.includes('non disponible'));
                                        
                                        return (
                                            <div 
                                                key={index}
                                                className={`border-2 rounded-xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group ${
                                                    isDarkMode 
                                                        ? 'bg-[#1a1a1a] border-gray-600 hover:border-blue-400' 
                                                        : 'bg-white border-gray-200 hover:border-blue-300'
                                                }`}
                                                onClick={() => setActivePrincipale(composantName)}
                                            >
                                                <div className="flex items-start justify-between mb-4">
                                                    <h3 className={`font-semibold text-lg group-hover:text-blue-600 ${
                                                        isDarkMode ? 'text-white' : 'text-gray-900'
                                                    }`}>
                                                        {composantName}
                                                    </h3>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            toggleFavorite(composantName);
                                                        }}
                                                        className={`transition-colors ${
                                                            isDarkMode 
                                                                ? 'text-gray-400 hover:text-yellow-400' 
                                                                : 'text-gray-400 hover:text-yellow-500'
                                                        }`}
                                                    >
                                                        {isFavorite(composantName) ? '★' : '☆'}
                                                    </button>
                                                </div>
                                                
                                                <p className={`text-sm mb-4 line-clamp-2 ${
                                                    isDarkMode ? 'text-gray-300' : 'text-gray-600'
                                                }`}>
                                                    {composantData.description}
                                                </p>
                                                
                                                <div className="flex items-center justify-between mb-2">
                                                    <span className={`text-xs px-2 py-1 rounded ${
                                                        isDarkMode 
                                                            ? 'bg-blue-900 text-blue-200' 
                                                            : 'bg-blue-100 text-blue-800'
                                                    }`}>
                                                        {composantData.category}
                                                    </span>
                                                </div>

                                                {/* Indicateurs de code disponible */}
                                               
                                            </div>
                                        );
                                    })}
                                </div>
                            ) : (
                                <div className="text-center py-12">
                                    <div className="text-6xl mb-4">📁</div>
                                    <h2 className={`text-xl font-bold mb-2 ${
                                        isDarkMode ? 'text-white' : 'text-gray-900'
                                    }`}>Sous-catégorie vide</h2>
                                    <p className={`mb-4 ${
                                        isDarkMode ? 'text-gray-300' : 'text-gray-600'
                                    }`}>Aucun composant n'a été ajouté à cette sous-catégorie.</p>
                                    <button
                                        onClick={() => setActiveSubcategory('')}
                                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                                    >
                                        Retour aux catégories 
                                    </button>
                                </div>
                            )}
                        </div>
                    ) : !activePrincipale ? (
                        // Vue d'accueil (sans sous-catégorie sélectionnée)
                        <div className="max-w-6xl mx-auto">
                            <div className="mb-8">
                                <h1 className="text-4xl font-bold mb-4 text-primary-600 ">
                                     Component Library
                                </h1>
                                <p className={`text-xl mb-6 ${
                                    isDarkMode ? 'text-gray-300' : 'text-gray-600'
                                }`}>
                                    Explore all your reusable components with their source code.
                                </p>
                                
                                {/* Statistiques rapides */}
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
                                    {[
                                        { value: Composants.length, label: 'Component', color: 'blue' },
                                        { 
                                            value: new Set(Composants.flatMap(comp => Object.values(comp)[0][0].category)).size, 
                                            label: 'Categories ', 
                                            color: 'green' 
                                        },
                                        { value: favorites.length, label: 'Favorites', color: 'purple' },
                                        { 
                                            value: Composants.filter(comp => {
                                                const data = Object.values(comp)[0][0];
                                                return data.codeSnippet?.find(obj => obj.REACT && !obj.REACT.includes('non disponible'));
                                            }).length, 
                                            label: 'Component React', 
                                            color: 'blue' 
                                        }
                                    ].map((stat, index) => (
                                        <div key={index} className={`p-4 rounded-lg shadow border ${
                                            isDarkMode 
                                                ? 'bg-[#1a1a1a] border-gray-600' 
                                                : 'bg-white border-gray-200'
                                        }`}>
                                            <div className={`text-2xl font-bold ${
                                                isDarkMode 
                                                    ? `text-${stat.color}-400` 
                                                    : `text-${stat.color}-600`
                                            }`}>
                                                {stat.value}
                                            </div>
                                            <div className={`text-sm ${
                                                isDarkMode ? 'text-gray-300' : 'text-gray-600'
                                            }`}>
                                                {stat.label}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <h2 className="text-2xl font-bold mb-6 text-primary-600">All Components</h2>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {Composants.map((composantObj, index) => {
                                    const composantName = Object.keys(composantObj)[0];
                                    const composantData = composantObj[composantName][0];
                                    const hasReact = composantData.codeSnippet?.find(obj => obj.REACT && !obj.REACT.includes('non disponible'));
                                    const hasHTML = composantData.codeSnippet?.find(obj => obj.HTML && !obj.HTML.includes('non disponible'));
                                    
                                    return (
                                        <div 
                                            key={index}
                                            className={`border-2 rounded-xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group ${
                                                isDarkMode 
                                                    ? 'bg-[#1a1a1a] border-gray-600 hover:border-blue-400' 
                                                    : 'bg-white border-gray-200 hover:border-blue-300'
                                            }`}
                                            onClick={() => setActivePrincipale(composantName)}
                                        >
                                            <div className="flex items-start justify-between mb-4">
                                                <h3 className={`font-semibold text-lg group-hover:text-blue-600 ${
                                                    isDarkMode ? 'text-white' : 'text-gray-900'
                                                }`}>
                                                    {composantName}
                                                </h3>
                                                <button
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        toggleFavorite(composantName);
                                                    }}
                                                    className={`transition-colors ${
                                                        isDarkMode 
                                                            ? 'text-gray-400 hover:text-yellow-400' 
                                                            : 'text-gray-400 hover:text-yellow-500'
                                                    }`}
                                                >
                                                    {isFavorite(composantName) ? '★' : '☆'}
                                                </button>
                                            </div>
                                            
                                            <p className={`text-sm mb-2 line-clamp-2 ${
                                                isDarkMode ? 'text-gray-300' : 'text-gray-600'
                                            }`}>
                                                {composantData.description}
                                            </p>
                                            
                                            <div className="flex items-center justify-between mb-2">
                                                <span className={`text-xs px-2 py-1 rounded ${
                                                    isDarkMode 
                                                        ? 'bg-blue-900 text-blue-200' 
                                                        : 'bg-blue-100 text-blue-800'
                                                }`}>
                                                    {composantData.category}
                                                </span>
                                                <span className={`text-xs px-2 py-1 rounded ${
                                                    isDarkMode 
                                                        ? 'bg-red-900 text-red-200' 
                                                        : 'bg-red-100 text-red-800'
                                                }`}>
                                                    {composantData.subcategory}
                                                </span>
                                            </div>
                                            
                                            
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ) : (
                        // Vue détaillée du composant
                        activeComponentData && (
                            <div className="max-w-6xl mx-auto">
                                {/* En-tête du composant */}
                                <div className="mb-8">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center space-x-4">
                                            <button
                                                onClick={() => {
                                                    if (activeSubcategory) {
                                                        setActivePrincipale('');
                                                    } else {
                                                        setActivePrincipale('');
                                                        setActiveSubcategory('');
                                                    }
                                                }}
                                                className={`flex items-center space-x-2 transition-colors ${
                                                    isDarkMode 
                                                        ? 'text-gray-300 hover:text-white' 
                                                        : 'text-gray-600 hover:text-gray-900'
                                                }`}
                                            >
                                                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
                                                </svg>
                                                <span>Retour</span>
                                            </button>
                                            <h1 className="text-3xl font-bold">
                                                {activeComponentData.name}
                                            </h1>
                                            <button
                                                onClick={() => toggleFavorite(activeComponentData.name)}
                                                className={`p-2 rounded-full transition-colors ${
                                                    isDarkMode 
                                                        ? 'hover:bg-yellow-900' 
                                                        : 'hover:bg-yellow-50'
                                                }`}
                                            >
                                                {isFavorite(activeComponentData.name) ? (
                                                    <span className="text-yellow-500 text-xl">★</span>
                                                ) : (
                                                    <span className={isDarkMode ? 'text-gray-400 text-xl' : 'text-gray-400 text-xl'}>☆</span>
                                                )}
                                            </button>
                                        </div>
                                        
                                        <div className="flex items-center space-x-3">
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                isDarkMode 
                                                    ? 'bg-blue-900 text-blue-200' 
                                                    : 'bg-blue-100 text-blue-800'
                                            }`}>
                                                {activeComponentData.category}
                                            </span>
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                                                isDarkMode 
                                                    ? 'bg-red-900 text-red-200' 
                                                    : 'bg-red-100 text-red-800'
                                            }`}>
                                                {activeComponentData.subcategory}
                                            </span>
                                        </div>
                                    </div>

                                    {/* DESCRIPTION dans encadré */}
                                    <div className={`border rounded-lg p-4 mb-6 ${
                                        isDarkMode 
                                            ? 'bg-blue-900 border-blue-700' 
                                            : 'bg-blue-50 border-blue-200'
                                    }`}>
                                        <p className={`text-lg leading-relaxed ${
                                            isDarkMode ? 'text-blue-200' : 'text-blue-800'
                                        }`}>
                                            {activeComponentData.description}
                                        </p>
                                    </div>
                                </div>

                                {/* Aperçu interactif */}
                                {renderComponentView(activeComponentData.view, activeComponentData.name, activeComponentData)}

                                {/* Code Snippet */}
                                <div className="mb-8">
                                    <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                        <CodeSquare   className="w-6 h-6" />
                                       CODE
                                    </h2>
                                    {renderCodePreview(activeComponentData.codeSnippet)}
                                </div>

                                {/* Navigation */}
                                <div className={`flex justify-between items-center pt-6 border-t ${
                                    isDarkMode ? 'border-gray-600' : 'border-gray-200'
                                }`}>
                                    <button 
                                        className={`flex items-center space-x-2 transition-colors ${
                                            isDarkMode 
                                                ? 'text-gray-300 hover:text-white' 
                                                : 'text-gray-600 hover:text-gray-900'
                                        }`}
                                        onClick={() => {
                                            const componentNames = activeSubcategory 
                                                ? composantsInSubcategory.map(comp => Object.keys(comp)[0])
                                                : getComponentNames();
                                            const currentIndex = componentNames.indexOf(activePrincipale);
                                            const prevIndex = currentIndex > 0 ? currentIndex - 1 : componentNames.length - 1;
                                            const prevComponent = componentNames[prevIndex];
                                            setActivePrincipale(prevComponent);
                                        }}
                                    >
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7"/>
                                        </svg>
                                        <span>Précédent</span>
                                    </button>

                                    <button 
                                        className="bg-blue-500 hover:bg-blue-600 text-white font-medium py-3 px-8 rounded-lg transition-colors flex items-center space-x-2 shadow-lg"
                                        onClick={() => {
                                            const componentNames = activeSubcategory 
                                                ? composantsInSubcategory.map(comp => Object.keys(comp)[0])
                                                : getComponentNames();
                                            const currentIndex = componentNames.indexOf(activePrincipale);
                                            const nextIndex = currentIndex < componentNames.length - 1 ? currentIndex + 1 : 0;
                                            const nextComponent = componentNames[nextIndex];
                                            setActivePrincipale(nextComponent);
                                        }}
                                    >
                                        <span>Suivant</span>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
                                        </svg>
                                    </button>
                                </div>
                            </div>
                        )
                    )}
                </div>
            </main>
        </div>
    );
};

export default Principale;