import { useState, useEffect, useRef } from 'react';
import '../../index.css';
import { useTransformedData } from '../../hooks/useTransformedData';
import Sidebar from '../Sidebar/Sidebar';
import Nav from './navbar/nav'; // ← Import inchangé
import { useTheme } from '../context/ThemeContext';
import { CodeSquare, Edit, Save, X } from "lucide-react";
import { useNavigate } from 'react-router-dom';
import { FaPlus } from 'react-icons/fa';
import { api } from '../../services/api';

const Principale = () => {
    const [copyStatus, setCopyStatus] = useState('');
    const [activeTab, setActiveTab] = useState('HTML');
    const [activePrincipale, setActivePrincipale] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [favorites, setFavorites] = useState([]);
    const [activeSubcategory, setActiveSubcategory] = useState('');
    const [composantsInSubcategory, setComposantsInSubcategory] = useState([]);
    const [resetScroll, setResetScroll] = useState(0);

    // États pour l'édition par composant
    const [editingStates, setEditingStates] = useState({});
    const [editedValues, setEditedValues] = useState({});
    const [saving, setSaving] = useState(false);

    const { Menu, Composants, loading, error, refetch } = useTransformedData();
    const { isDarkMode } = useTheme();
    const navigate = useNavigate();
    const mainContentRef = useRef(null);

    // Fonctions utilitaires pour gérer l'édition par composant
    const getEditingState = (componentName, field) => {
        return editingStates[componentName]?.[field] || false;
    };

    const setEditingState = (componentName, field, value) => {
        setEditingStates(prev => ({
            ...prev,
            [componentName]: {
                ...prev[componentName],
                [field]: value
            }
        }));
    };

    const getEditedValue = (componentName, field) => {
        return editedValues[componentName]?.[field] || '';
    };

    const setEditedValue = (componentName, field, value) => {
        setEditedValues(prev => ({
            ...prev,
            [componentName]: {
                ...prev[componentName],
                [field]: value
            }
        }));
    };

    const resetEditingStates = (componentName) => {
        setEditingStates(prev => {
            const newState = { ...prev };
            delete newState[componentName];
            return newState;
        });
        setEditedValues(prev => {
            const newState = { ...prev };
            delete newState[componentName];
            return newState;
        });
    };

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

    // Réinitialiser les états d'édition quand on change de composant
    useEffect(() => {
        resetEditingStates(activePrincipale);
    }, [activePrincipale]);

    // Filtrer les composants par sous-catégorie
    useEffect(() => {
        if (activeSubcategory) {
            const filtered = Composants.filter(composantObj => {
                const composantName = Object.keys(composantObj)[0];
                const composantData = composantObj[composantName][0];
                return composantData.subcategory === activeSubcategory;
            });
            setComposantsInSubcategory(filtered);
            setResetScroll(prev => prev + 1);
        }
    }, [activeSubcategory, Composants]);

    // RÉINITIALISATION FORCÉE DU SCROLL
    useEffect(() => {
        if (resetScroll > 0) {
            setTimeout(() => {
                if (mainContentRef.current) {
                    mainContentRef.current.scrollTo({ top: 0, behavior: 'instant' });
                    mainContentRef.current.scrollTop = 0;
                }
                window.scrollTo({ top: 0, behavior: 'instant' });
            }, 10);

            setTimeout(() => {
                if (mainContentRef.current) {
                    mainContentRef.current.scrollTo({ top: 0, behavior: 'instant' });
                }
                window.scrollTo({ top: 0, behavior: 'instant' });
            }, 100);
        }
    }, [resetScroll]);

    // Réinitialiser le scroll quand on change de composant individuel
    useEffect(() => {
        if (activePrincipale) {
            setTimeout(() => {
                if (mainContentRef.current) {
                    mainContentRef.current.scrollTo({ top: 0, behavior: 'smooth' });
                }
            }, 100);
        }
    }, [activePrincipale]);

    //  AJOUT : Écouter les événements de recherche depuis la navbar
    useEffect(() => {
        const handleNavbarSearch = (event) => {
            const { type, value } = event.detail;
            
            if (type === 'subcategory') {
                console.log('🎯 Navigation depuis navbar - Sous-catégorie:', value);
                handleSubcategoryChange(value);
            } else if (type === 'component') {
                console.log('🎯 Navigation depuis navbar - Composant:', value);
                setActivePrincipale(value);
                setActiveSubcategory('');
                setComposantsInSubcategory([]);
                setResetScroll(prev => prev + 1);
            }
        };

        window.addEventListener('navbar-search-select', handleNavbarSearch);
        
        return () => {
            window.removeEventListener('navbar-search-select', handleNavbarSearch);
        };
    }, []); // Pas de dépendances pour éviter les boucles infinies

    const handleCopy = async (codeSnippet) => {
        try {
            const snippetObj = codeSnippet.find(obj => obj.hasOwnProperty(activeTab));
            const codeToCopy = snippetObj ? snippetObj[activeTab] : '';

            if (codeToCopy) {
                await navigator.clipboard.writeText(codeToCopy);
                setCopyStatus('✅ Copy... !');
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

    // Fonction pour démarrer l'édition du code
    const startEditingCode = (componentName, codeSnippet) => {
        const snippetObj = codeSnippet.find(obj => obj.hasOwnProperty(activeTab));
        const currentCode = snippetObj ? snippetObj[activeTab] : '';
        setEditedValue(componentName, 'code', currentCode);
        setEditingState(componentName, 'code', true);
    };

    // Fonction pour démarrer l'édition de la description
    const startEditingDescription = (componentName, currentDescription) => {
        setEditedValue(componentName, 'description', currentDescription);
        setEditingState(componentName, 'description', true);
    };

    // Fonction pour démarrer l'édition du nom
    const startEditingName = (componentName, currentName) => {
        setEditedValue(componentName, 'name', currentName);
        setEditingState(componentName, 'name', true);
    };

    // Fonction pour sauvegarder les modifications
    const saveChanges = async (componentName, codeSnippet, currentDescription) => {
        setSaving(true);
        try {
            console.log('💾 Début sauvegarde pour:', componentName);

            // Récupérer tous les composants pour trouver l'ID
            const composantResponse = await api.get('/composants');
            const composant = composantResponse.find(comp => comp.Nom === componentName);

            if (!composant) {
                throw new Error(`Composant "${componentName}" non trouvé`);
            }

            console.log('🔍 Composant trouvé:', {
                id: composant.IdComposant,
                name: composant.Nom
            });

            const updates = [];
            const errors = [];

            // Sauvegarder le code modifié
            if (getEditingState(componentName, 'code') && getEditedValue(componentName, 'code').trim()) {
                try {
                    // Récupérer tous les codes pour trouver le code existant
                    const codesResponse = await api.get('/codes');
                    const existingCode = codesResponse.find(code =>
                        code.IdComposant === composant.IdComposant &&
                        code.language && code.language.toUpperCase() === activeTab
                    );

                    if (existingCode) {
                        // Mettre à jour le code existant
                        await api.put(`/codes/${existingCode.IdCode}`, {
                            language: activeTab,
                            Code: getEditedValue(componentName, 'code'),
                            IdComposant: composant.IdComposant
                        });
                        console.log('✅ Code mis à jour:', {
                            id: existingCode.IdCode,
                            language: activeTab
                        });
                    } else {
                        // Créer un nouveau code si aucun n'existe
                        await api.post('/codes', {
                            language: activeTab,
                            Code: getEditedValue(componentName, 'code'),
                            IdComposant: composant.IdComposant
                        });
                        console.log('✅ Nouveau code créé:', { language: activeTab });
                    }
                    updates.push('code');
                } catch (error) {
                    console.error('❌ Erreur sauvegarde code:', error);
                    errors.push('code');
                }
            }

            // Sauvegarder la description modifiée
            if (getEditingState(componentName, 'description') && getEditedValue(componentName, 'description').trim()) {
                try {
                    await api.put(`/composants/${composant.IdComposant}`, {
                        Category: composant.Category,
                        Titre: composant.Titre,
                        Nom: composant.Nom,
                        Description: getEditedValue(componentName, 'description')
                    });
                    console.log('✅ Description mise à jour');
                    updates.push('description');
                } catch (error) {
                    console.error('❌ Erreur sauvegarde description:', error);
                    errors.push('description');
                }
            }

            // Recharger les données seulement si au moins une mise à jour a réussi
            if (updates.length > 0) {
                await refetch();
                console.log('✅ Données rechargées');
            }

            // Réinitialiser les états d'édition pour ce composant
            resetEditingStates(componentName);

            // Afficher un message de statut
            if (errors.length > 0 && updates.length === 0) {
                setCopyStatus(`❌ Erreur: ${errors.join(' et ')}`);
            } else if (errors.length > 0) {
                setCopyStatus(`⚠️ Partiellement sauvegardé: ${updates.join(' et ')} OK, ${errors.join(' et ')} échoué`);
            } else if (updates.length > 0) {
                setCopyStatus(`✅ ${updates.join(' et ')} sauvegardé(s) !`);
            } else {
                setCopyStatus('ℹ️ Aucune modification à sauvegarder');
            }

            setTimeout(() => setCopyStatus(''), 3000);

        } catch (error) {
            console.error('❌ Erreur générale sauvegarde:', error);
            setCopyStatus(`❌ Erreur: ${error.message}`);
            setTimeout(() => setCopyStatus(''), 3000);
        } finally {
            setSaving(false);
        }
    };

    // Fonction pour sauvegarder le nom modifié
    const saveNameChanges = async (componentName, newName) => {
        setSaving(true);
        try {
            console.log('💾 Sauvegarde du nom:', { ancien: componentName, nouveau: newName });

            // Récupérer tous les composants pour trouver l'ID
            const composantResponse = await api.get('/composants');
            const composant = composantResponse.find(comp => comp.Nom === componentName);

            if (!composant) {
                throw new Error(`Composant "${componentName}" non trouvé`);
            }

            // Mettre à jour le nom du composant
            await api.put(`/composants/${composant.IdComposant}`, {
                Category: composant.Category,
                Titre: composant.Titre,
                Nom: newName,
                Description: composant.Description
            });

            console.log('✅ Nom mis à jour');

            // Recharger les données
            await refetch();

            // Réinitialiser l'état d'édition pour ce composant
            resetEditingStates(componentName);

            // Afficher un message de succès
            setCopyStatus('✅ Nom sauvegardé !');
            setTimeout(() => setCopyStatus(''), 3000);

        } catch (error) {
            console.error('❌ Erreur sauvegarde nom:', error);
            setCopyStatus('❌ Erreur sauvegarde nom');
            setTimeout(() => setCopyStatus(''), 3000);
        } finally {
            setSaving(false);
        }
    };

    // Fonction pour annuler l'édition
    const cancelEditing = (componentName) => {
        resetEditingStates(componentName);
    };

    const toggleFavorite = (componentName) => {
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

    const handleSubcategoryChange = (subcategory) => {
        setActiveSubcategory(subcategory);
        setActivePrincipale('');
        setResetScroll(prev => prev + 1);
    };

    const handleBackToCategories = () => {
        setActiveSubcategory('');
        setActivePrincipale('');
        setResetScroll(prev => prev + 1);
    };

    const renderCodePreview = (codeSnippet, componentName) => {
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

        const cleanedCode = rawCode.replace(/\s+$/, '');
        const lines = cleanedCode.split('\n');

        const isEditingCode = getEditingState(componentName, 'code');
        const currentEditedCode = getEditedValue(componentName, 'code');

        return (
            <div className="bg-gray-900 rounded-lg overflow-hidden mb-6 border border-gray-700">
                <div className="flex flex-wrap items-center justify-between border-b border-gray-700 bg-gray-800">
                    <div className="flex">
                        {['HTML','CSS','JS', 'REACT', 'VUE', 'ANGULAR'].map(lang => (
                            <button
                                key={lang}
                                className={`px-4 py-3 text-sm font-medium transition-colors ${activeTab === lang
                                    ? 'bg-gray-900 text-white border-b-2 border-blue-500'
                                    : 'text-gray-300 hover:text-white hover:bg-gray-700'
                                    }`}
                                onClick={() => {
                                    setActiveTab(lang);
                                    if (isEditingCode) {
                                        cancelEditing(componentName);
                                    }
                                }}
                                disabled={isEditingCode}
                            >
                                {lang}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center space-x-3 px-4">
                        <span className="text-xs text-gray-400">
                            {activeTab} • {lines.length} lignes
                        </span>

                        {/* Boutons d'édition/sauvegarde du code */}
                        {isEditingCode ? (
                            <div className="flex items-center space-x-2">
                                <button
                                    className="flex items-center space-x-2 text-green-300 hover:text-green-100 transition-colors bg-green-700 hover:bg-green-600 px-3 py-2 rounded text-sm disabled:opacity-50"
                                    onClick={() => saveChanges(componentName, codeSnippet, null)}
                                    disabled={saving}
                                >
                                    <Save className="w-4 h-4" />
                                    <span>{saving ? 'Sauvegarde...' : 'Save'}</span>
                                </button>
                                <button
                                    className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded text-sm"
                                    onClick={() => cancelEditing(componentName)}
                                >
                                    <X className="w-4 h-4" />
                                    <span>Cancel</span>
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-2">
                                <button
                                    className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors bg-gray-700 hover:bg-gray-600 px-3 py-2 rounded text-sm"
                                    onClick={() => handleCopy(codeSnippet)}
                                >
                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                        <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                                        <path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"></path>
                                    </svg>
                                    <span>{copyStatus || 'Copy'}</span>
                                </button>
                                <button
                                    className="flex items-center space-x-2 text-blue-300 hover:text-blue-100 transition-colors bg-blue-700 hover:bg-blue-600 px-3 py-2 rounded text-sm"
                                    onClick={() => startEditingCode(componentName, codeSnippet)}
                                >
                                    <Edit className="w-4 h-4" />
                                    <span>Edit</span>
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex max-h-96 overflow-auto bg-gray-900">
                    <div className="sticky left-0 bg-gray-900 text-gray-500 text-right py-4 text-xs border-r border-gray-700">
                        <div className="px-3 space-y-0.5">
                            {lines.map((_, i) => (
                                <div key={i} className="leading-6 font-mono select-none">
                                    {i + 1}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex-1 min-w-0">
                        {isEditingCode ? (
                            <textarea
                                value={currentEditedCode}
                                onChange={(e) => setEditedValue(componentName, 'code', e.target.value)}
                                className="w-full h-96 p-4 text-green-400 text-sm font-mono bg-gray-800 border border-gray-600 rounded resize-none focus:outline-none focus:border-blue-500"
                                spellCheck={false}
                            />
                        ) : (
                            <pre className="p-4 text-green-400 text-sm font-mono">
                                <code className="block whitespace-pre">
                                    {cleanedCode}
                                </code>
                            </pre>
                        )}
                    </div>
                </div>
            </div>
        );
    };

    const renderComponentView = (view, name, componentData) => {
        const hasReact = componentData?.codeSnippet?.find(obj => obj.REACT && !obj.REACT.includes('non disponible'));
        const hasHTML = componentData?.codeSnippet?.find(obj => obj.HTML && !obj.HTML.includes('non disponible'));

        const componentType = hasReact ? 'REACT' : hasHTML ? 'HTML' : 'AUCUN';

        return (
            <div className={`border-2 border-dashed rounded-xl p-6 mb-6 bg-gradient-to-br ${isDarkMode
                ? 'border-gray-600 from-gray-800 to-gray-900'
                : 'border-blue-200 from-blue-50 to-white'
                }`}>
                <div className="flex items-center justify-between mb-4">
                    <h3 className={`text-lg font-semibold ${isDarkMode ? 'text-white' : 'text-gray-800'
                        }`}>
                        Aperçu Live
                        <span className={`text-sm font-normal ml-2 px-2 py-1 rounded ${componentType === 'REACT' ? 'bg-blue-100 text-blue-800' :
                            componentType === 'HTML' ? 'bg-green-100 text-green-800' :
                                'bg-gray-100 text-gray-800'
                            }`}>
                            {componentType === 'REACT' ? '⚛️ REACT' :
                                componentType === 'HTML' ? '🌐 HTML' :
                                    '📝 AUCUN CODE'}
                        </span>
                    </h3>
                </div>

                <div className={`flex justify-center items-center min-h-[200px] rounded-lg p-6 ${isDarkMode ? 'bg-gray-700' : 'bg-white'
                    }`}>
                    {view || (
                        <div className={`text-center ${isDarkMode ? 'text-red-400' : 'text-red-500'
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

    const renderComponentDetail = (composantObj, index) => {
        const composantName = Object.keys(composantObj)[0];
        const composantData = composantObj[composantName][0];

        const isEditingName = getEditingState(composantName, 'name');
        const isEditingDescription = getEditingState(composantName, 'description');
        const currentEditedName = getEditedValue(composantName, 'name');
        const currentEditedDescription = getEditedValue(composantName, 'description');

        return (
            <div key={index} className={`mb-8 rounded-xl border-2 ${isDarkMode
                ? 'bg-[#1a1a1a] border-gray-600'
                : 'bg-white border-gray-200'
                } shadow-lg`}>

                <div className="p-6">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4">
                            {/* Section nom avec édition */}
                            <div className="flex items-center space-x-2">
                                {isEditingName ? (
                                    <div className="flex items-center space-x-2">
                                        <input
                                            type="text"
                                            value={currentEditedName}
                                            onChange={(e) => setEditedValue(composantName, 'name', e.target.value)}
                                            className={`text-xl font-bold px-3 py-1 rounded border focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDarkMode
                                                ? 'bg-gray-800 text-white border-gray-600'
                                                : 'bg-white text-gray-800 border-gray-300'
                                                }`}
                                            style={!isDarkMode ? { color: '#145474' } : {}}
                                            autoFocus
                                        />
                                        <div className="flex space-x-1">
                                            <button
                                                className="flex items-center space-x-1 text-green-600 hover:text-green-800 transition-colors"
                                                onClick={() => saveNameChanges(composantName, currentEditedName)}
                                                disabled={saving}
                                            >
                                                <Save className="w-4 h-4" />
                                            </button>
                                            <button
                                                className="flex items-center space-x-1 text-red-600 hover:text-red-800 transition-colors"
                                                onClick={() => cancelEditing(composantName)}
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex items-center space-x-2">
                                        <h3
                                            className={`text-xl font-bold text-center ${isDarkMode ? 'text-white' : ''
                                                }`}
                                            style={!isDarkMode ? { color: '#145474' } : {}}
                                        >
                                            {composantName}
                                        </h3>
                                        <button
                                            className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 transition-colors"
                                            onClick={() => startEditingName(composantName, composantName)}
                                        >
                                            <Edit className="w-4 h-4" />
                                        </button>
                                    </div>
                                )}
                            </div>

                            <button
                                onClick={() => toggleFavorite(composantName)}
                                className={`p-2 rounded-full transition-colors ${isDarkMode
                                    ? 'hover:bg-yellow-900'
                                    : 'hover:bg-yellow-50'
                                    }`}
                            >
                                {isFavorite(composantName) ? (
                                    <span className="text-yellow-500 text-lg">★</span>
                                ) : (
                                    <span className={isDarkMode ? 'text-gray-400 text-lg' : 'text-gray-400 text-lg'}>☆</span>
                                )}
                            </button>
                        </div>

                        <div className="flex items-center space-x-2">
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${isDarkMode
                                ? 'bg-blue-900 text-blue-200'
                                : 'bg-blue-100 text-blue-800'
                                }`}>
                                {composantData.category}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${isDarkMode
                                ? 'bg-red-900 text-red-200'
                                : 'bg-red-100 text-red-800'
                                }`}>
                                {composantData.subcategory}
                            </span>
                        </div>
                    </div>

                    {/* Section description avec édition */}
                    <div className={`border rounded-lg p-4 mt-4 relative ${isDarkMode
                        ? 'bg-blue-900 border-blue-700'
                        : 'bg-blue-50 border-blue-200'
                        }`}>
                        <div className="flex justify-between items-start mb-2">
                            <label className={`text-sm font-medium ${isDarkMode ? 'text-blue-200' : 'text-blue-800'
                                }`}>
                                Component description:
                            </label>

                            {isEditingDescription ? (
                                <div className="flex space-x-2">
                                    <button
                                        className="flex items-center space-x-1 text-green-600 hover:text-green-800 transition-colors"
                                        onClick={() => saveChanges(composantName, null, composantData.description)}
                                        disabled={saving}
                                    >
                                        <Save className="w-4 h-4" />
                                        <span className="text-sm">{saving ? '...' : 'Save'}</span>
                                    </button>
                                    <button
                                        className="flex items-center space-x-1 text-red-600 hover:text-red-800 transition-colors"
                                        onClick={() => cancelEditing(composantName)}
                                    >
                                        <X className="w-4 h-4" />
                                        <span className="text-sm">Cancel</span>
                                    </button>
                                </div>
                            ) : (
                                <button
                                    className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 transition-colors"
                                    onClick={() => startEditingDescription(composantName, composantData.description)}
                                >
                                    <Edit className="w-4 h-4" />
                                    <span className="text-sm">Edit</span>
                                </button>
                            )}
                        </div>

                        {isEditingDescription ? (
                            <textarea
                                value={currentEditedDescription}
                                onChange={(e) => setEditedValue(composantName, 'description', e.target.value)}
                                className={`w-full p-3 rounded border focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDarkMode
                                    ? 'bg-gray-800 text-white border-gray-600'
                                    : 'bg-white text-gray-800 border-gray-300'
                                    }`}
                                rows="3"
                            />
                        ) : (
                            <div className={`whitespace-pre-wrap leading-relaxed ${isDarkMode ? 'text-blue-200' : 'text-blue-800'
                                }`}>
                                {composantData.description}
                            </div>
                        )}
                    </div>
                </div>

                <div className="p-6">
                    {renderComponentView(composantData.view, composantName, composantData)}

                    <div className="mb-6">
                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                            <CodeSquare className="w-6 h-6" />
                            CODE
                        </h2>
                        {renderCodePreview(composantData.codeSnippet, composantName)}
                    </div>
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
                <main className={`flex-1 p-8 ml-80 ${isDarkMode ? 'bg-[#0d0d0d]' : 'bg-[#C8DDE7]'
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
            <div className={`flex items-center justify-center min-h-screen ${isDarkMode ? 'bg-[#0d0d0d] text-white' : 'bg-[#C8DDE7] text-gray-800'
                }`}>
                <div className="text-center max-w-md">
                    <div className="text-red-500 text-6xl mb-4">⚠️</div>
                    <h2 className="text-xl font-bold mb-2">Loading error</h2>
                    <p className="mb-4">{error}</p>
                    <button
                        onClick={refetch}
                        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                    >
                        Try again
                    </button>
                </div>
            </div>
        );
    }

    const activeComponentData = getActiveComponentData();

    return (
        <div className="flex min-h-screen">
            <Sidebar
                activeSubcategory={activeSubcategory}
                setActiveSubcategory={handleSubcategoryChange}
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

            <div className="flex-1 flex flex-col ml-64">
                {/* Navbar indépendante */}
                <Nav />
                
                <main
                    ref={mainContentRef}
                    className={`flex-1 overflow-y-auto pt-16 transition-colors duration-300 ${isDarkMode ? 'bg-[#0d0d0d] text-white' : 'bg-[#C8DDE7] text-gray-800'
                        }`}
                    key={`main-${resetScroll}`}
                >
                    <div className="p-8">
                        {activeSubcategory && !activePrincipale ? (
                            <div className="max-w-6xl mx-auto">
                                <div className="mb-8">
                                    <div className="flex items-center justify-between mb-6">
                                        <div className="flex items-center space-x-4">
                                            <div className={`h-6 border-l ${isDarkMode ? 'border-gray-600' : 'border-gray-300'
                                                }`}></div>
                                            <h1 className="text-3xl font-bold text-primary-600">
                                                {activeSubcategory}
                                            </h1>
                                        </div>

                                        <div className="flex items-center space-x-4">
                                            <span className={`px-3 py-1 rounded-full text-sm font-medium ${isDarkMode
                                                ? 'bg-green-900 text-green-200'
                                                : 'bg-green-100 text-green-800'
                                                }`}>
                                                {composantsInSubcategory.length} composant(s)
                                            </span>
                                        </div>
                                    </div>
                                </div>

                                {composantsInSubcategory.length > 0 ? (
                                    <div>
                                        {composantsInSubcategory.map((composantObj, index) =>
                                            renderComponentDetail(composantObj, index)
                                        )}
                                    </div>
                                ) : (
                                    <div className="text-center py-12">
                                        <div className="text-6xl mb-4">📁</div>
                                        <h2 className={`text-xl font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-gray-900'
                                            }`}>Sous-catégorie vide</h2>
                                        <p className={`mb-4 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'
                                            }`}>Aucun composant n'a été ajouté à cette sous-catégorie.</p>
                                        <button
                                            onClick={handleBackToCategories}
                                            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition-colors"
                                        >
                                            Back to categories
                                        </button>
                                    </div>
                                )}
                            </div>
                        ) : !activePrincipale ? (
                            <div className="max-w-6xl mx-auto">
                                <div className="mb-8">
                                    <h1 className="text-4xl font-bold mb-4 text-primary-600">
                                        Component Library
                                    </h1>
                                    <p className={`text-xl mb-6 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'
                                        }`}>
                                        Explore all your reusable components with their source code.
                                    </p>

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
                                            <div key={index} className={`p-4 rounded-lg shadow border ${isDarkMode
                                                ? 'bg-[#1a1a1a] border-gray-600'
                                                : 'bg-white border-gray-200'
                                                }`}>
                                                <div className={`text-2xl font-bold ${isDarkMode
                                                    ? `text-${stat.color}-400`
                                                    : `text-${stat.color}-600`
                                                    }`}>
                                                    {stat.value}
                                                </div>
                                                <div className={`text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'
                                                    }`}>
                                                    {stat.label}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="flex items-center justify-between mb-6">
                                    <h2 className="text-2xl font-bold text-primary-600">All Components</h2>
                                    <button
                                        onClick={() => navigate('/formulaire')}
                                        className="group flex items-center space-x-3 bg-[#145474] hover:bg-[#0f405c] text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-[#145474] focus:ring-opacity-50"
                                    >
                                        <FaPlus className="w-5 h-5" />
                                        <span>Add new component</span>
                                    </button>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {Composants.map((composantObj, index) => {
                                        const composantName = Object.keys(composantObj)[0];
                                        const composantData = composantObj[composantName][0];
                                        const hasReact = composantData.codeSnippet?.find(obj => obj.REACT && !obj.REACT.includes('non disponible'));
                                        const hasHTML = composantData.codeSnippet?.find(obj => obj.HTML && !obj.HTML.includes('non disponible'));

                                        return (
                                            <div
                                                key={index}
                                                className={`border-2 rounded-xl p-6 hover:shadow-lg transition-all duration-300 cursor-pointer group ${isDarkMode
                                                    ? 'bg-[#1a1a1a] border-gray-600 hover:border-blue-400'
                                                    : 'bg-white border-gray-200 hover:border-blue-300'
                                                    }`}
                                                onClick={() => setActivePrincipale(composantName)}
                                            >
                                                <div className="flex items-start justify-between mb-4">
                                                    <h3 className={`font-semibold text-lg group-hover:text-blue-600 ${isDarkMode ? 'text-white' : 'text-gray-900'
                                                        }`}>
                                                        {composantName}
                                                    </h3>
                                                    <button
                                                        onClick={(e) => {
                                                            e.stopPropagation();
                                                            toggleFavorite(composantName);
                                                        }}
                                                        className={`transition-colors ${isDarkMode
                                                            ? 'text-gray-400 hover:text-yellow-400'
                                                            : 'text-gray-400 hover:text-yellow-500'
                                                            }`}
                                                    >
                                                        {isFavorite(composantName) ? '★' : '☆'}
                                                    </button>
                                                </div>

                                                <p className={`text-sm mb-2 line-clamp-2 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'
                                                    }`}>
                                                    {composantData.description}
                                                </p>

                                                <div className="flex items-center justify-between mb-2">
                                                    <span className={`text-xs px-2 py-1 rounded ${isDarkMode
                                                        ? 'bg-blue-900 text-blue-200'
                                                        : 'bg-blue-100 text-blue-800'
                                                        }`}>
                                                        {composantData.category}
                                                    </span>
                                                    <span className={`text-xs px-2 py-1 rounded ${isDarkMode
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
                            activeComponentData && (
                                <div className="max-w-6xl mx-auto">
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
                                                    className={`flex items-center space-x-2 transition-colors ${isDarkMode
                                                        ? 'text-gray-300 hover:text-white'
                                                        : 'text-gray-600 hover:text-gray-900'
                                                        }`}
                                                >
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                                    </svg>
                                                    <span>Return</span>
                                                </button>

                                                {/* Section nom avec édition pour la vue détaillée */}
                                                <div className="flex items-center space-x-2">
                                                    {getEditingState(activeComponentData.name, 'name') ? (
                                                        <div className="flex items-center space-x-2">
                                                            <input
                                                                type="text"
                                                                value={getEditedValue(activeComponentData.name, 'name')}
                                                                onChange={(e) => setEditedValue(activeComponentData.name, 'name', e.target.value)}
                                                                className={`text-3xl font-bold px-3 py-1 rounded border focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDarkMode
                                                                    ? 'bg-gray-800 text-white border-gray-600'
                                                                    : 'bg-white text-gray-800 border-gray-300'
                                                                    }`}
                                                                autoFocus
                                                            />
                                                            <div className="flex space-x-1">
                                                                <button
                                                                    className="flex items-center space-x-1 text-green-600 hover:text-green-800 transition-colors"
                                                                    onClick={() => saveNameChanges(activeComponentData.name, getEditedValue(activeComponentData.name, 'name'))}
                                                                    disabled={saving}
                                                                >
                                                                    <Save className="w-4 h-4" />
                                                                </button>
                                                                <button
                                                                    className="flex items-center space-x-1 text-red-600 hover:text-red-800 transition-colors"
                                                                    onClick={() => cancelEditing(activeComponentData.name)}
                                                                >
                                                                    <X className="w-4 h-4" />
                                                                </button>
                                                            </div>
                                                        </div>
                                                    ) : (
                                                        <div className="flex items-center space-x-2">
                                                            <h1 className="text-3xl font-bold">
                                                                {activeComponentData.name}
                                                            </h1>
                                                            <button
                                                                className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 transition-colors"
                                                                onClick={() => startEditingName(activeComponentData.name, activeComponentData.name)}
                                                            >
                                                                <Edit className="w-4 h-4" />
                                                            </button>
                                                        </div>
                                                    )}
                                                </div>

                                                <button
                                                    onClick={() => toggleFavorite(activeComponentData.name)}
                                                    className={`p-2 rounded-full transition-colors ${isDarkMode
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
                                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${isDarkMode
                                                    ? 'bg-blue-900 text-blue-200'
                                                    : 'bg-blue-100 text-blue-800'
                                                    }`}>
                                                    {activeComponentData.category}
                                                </span>
                                                <span className={`px-3 py-1 rounded-full text-sm font-medium ${isDarkMode
                                                    ? 'bg-red-900 text-red-200'
                                                    : 'bg-red-100 text-red-800'
                                                    }`}>
                                                    {activeComponentData.subcategory}
                                                </span>
                                            </div>
                                        </div>

                                        {/* Section description avec édition pour la vue détaillée */}
                                        <div className={`border rounded-lg p-4 mb-6 relative ${isDarkMode
                                            ? 'bg-blue-900 border-blue-700'
                                            : 'bg-blue-50 border-blue-200'
                                            }`}>
                                            <div className="flex justify-between items-start mb-2">
                                                <label className={`text-sm font-medium ${isDarkMode ? 'text-blue-200' : 'text-blue-800'
                                                    }`}>
                                                   Component description: 
                                                </label>

                                                {getEditingState(activeComponentData.name, 'description') ? (
                                                    <div className="flex space-x-2">
                                                        <button
                                                            className="flex items-center space-x-1 text-green-600 hover:text-green-800 transition-colors"
                                                            onClick={() => saveChanges(activeComponentData.name, null, activeComponentData.description)}
                                                            disabled={saving}
                                                        >
                                                            <Save className="w-4 h-4" />
                                                            <span className="text-sm">{saving ? '...' : 'Sauvegarder'}</span>
                                                        </button>
                                                        <button
                                                            className="flex items-center space-x-1 text-red-600 hover:text-red-800 transition-colors"
                                                            onClick={() => cancelEditing(activeComponentData.name)}
                                                        >
                                                            <X className="w-4 h-4" />
                                                            <span className="text-sm">Cancel</span>
                                                        </button>
                                                    </div>
                                                ) : (
                                                    <button
                                                        className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 transition-colors"
                                                        onClick={() => startEditingDescription(activeComponentData.name, activeComponentData.description)}
                                                    >
                                                        <Edit className="w-4 h-4" />
                                                        <span className="text-sm">Edit</span>
                                                    </button>
                                                )}
                                            </div>

                                            {getEditingState(activeComponentData.name, 'description') ? (
                                                <textarea
                                                    value={getEditedValue(activeComponentData.name, 'description')}
                                                    onChange={(e) => setEditedValue(activeComponentData.name, 'description', e.target.value)}
                                                    className={`w-full p-3 rounded border focus:outline-none focus:ring-2 focus:ring-blue-500 ${isDarkMode
                                                        ? 'bg-gray-800 text-white border-gray-600'
                                                        : 'bg-white text-gray-800 border-gray-300'
                                                        }`}
                                                    rows="3"
                                                />
                                            ) : (
                                                <div className={`text-lg whitespace-pre-wrap leading-relaxed ${isDarkMode ? 'text-blue-200' : 'text-blue-800'
                                                    }`}>
                                                    {activeComponentData.description}
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {renderComponentView(activeComponentData.view, activeComponentData.name, activeComponentData)}

                                    <div className="mb-8">
                                        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                                            <CodeSquare className="w-6 h-6" />
                                            CODE
                                        </h2>
                                        {renderCodePreview(activeComponentData.codeSnippet, activeComponentData.name)}
                                    </div>

                                    <div className={`flex justify-between items-center pt-6 border-t ${isDarkMode ? 'border-gray-600' : 'border-gray-200'
                                        }`}>
                                        <button
                                            className={`flex items-center space-x-2 transition-colors ${isDarkMode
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
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                                            </svg>
                                            <span>Previous</span>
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
                                            <span>Next</span>
                                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                                            </svg>
                                        </button>
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Principale;