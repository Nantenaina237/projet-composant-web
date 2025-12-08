import React, { useState, useEffect } from 'react';
import { formService } from '../../services/formService';
import Nav from '../section/navbar/nav';
import MyFooter from '../footer/footer';
import Sidebar from '../Sidebar/Sidebar';
import { useTheme } from '../context/ThemeContext';
import { FaSave, FaSpinner } from 'react-icons/fa';

export default function Formulaire() {
  const [formData, setFormData] = useState({
    type: '',
    subtype: '',
    newSubtype: '',
    newType: '',
    composant: '',
    description: '',
    composantType: '',
    codeContent: ''
  });
  const [categories, setCategories] = useState([]);
  const [subCategories, setSubCategories] = useState([]);
  const [showNewSubtype, setShowNewSubtype] = useState(false);
  const [showNewType, setShowNewType] = useState(false);
  const [codes, setCodes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  // États pour le Sidebar
  const [activeSubcategory, setActiveSubcategory] = useState('');
  const [activePrincipale, setActivePrincipale] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [favorites, setFavorites] = useState([]);
  const [composantsInSubcategory, setComposantsInSubcategory] = useState([]);

  const { isDarkMode } = useTheme();

  // Catégories prédéfinies (sans AUTRE)
  const predefinedCategories = [
    'COMPOSANTS',
    'GRID', 
    'NAVIGATION',
    'PAGE COMPLET',
    'FORMES',
  ];

  // Sous-catégories prédéfinies
  const predefinedSubCategories = {
    'COMPOSANTS': ['Bouton', 'Button group', 'Placeholder', 'Alert', 'SearchInput', 'Accordeon'],
    'GRID': ['Container', 'Items', 'Lines', 'Tracks'],
    'NAVIGATION': ['Breadcumb', 'Footer', 'Navbar', 'Pagination', 'Sidebar', 'Sidenav', 'Menu'],
    'PAGE COMPLET': ['Login', 'Sign up', '404 Error', 'Blank page', 'Page white', 'Dashboard'],
    'FORMES': ['Overview', 'Autocomplete', 'File', 'Input fields', 'Input group', 'Select', 'DataTimepick', 'Champ de recherche', 'Validation']
  };

  // Charger les sous-catégories quand la catégorie change
  useEffect(() => {
    if (formData.type) {
      const subs = predefinedSubCategories[formData.type] || [];
      setSubCategories(subs);
      setShowNewSubtype(false);
      
      // Réinitialiser la sous-catégorie si elle n'existe pas dans la nouvelle catégorie
      if (formData.subtype && !subs.includes(formData.subtype)) {
        setFormData(prev => ({ ...prev, subtype: '' }));
      }
    } else {
      setSubCategories([]);
      setShowNewSubtype(false);
    }
  }, [formData.type]);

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

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => {
      const updated = { ...prev, [name]: value };
      
      // Réinitialiser la sous-catégorie si la catégorie change
      if (name === 'type') {
        updated.subtype = '';
        updated.newSubtype = '';
      }
      
      return updated;
    });
  };

  // Fonction pour ajouter une nouvelle catégorie
  const handleAddNewType = () => {
    setShowNewType(true);
    setFormData(prev => ({ ...prev, type: '' }));
  };

  // Fonction pour annuler l'ajout de nouvelle catégorie
  const handleCancelNewType = () => {
    setShowNewType(false);
    setFormData(prev => ({ ...prev, newType: '' }));
  };

  const handleAddNewSubtype = () => {
    setShowNewSubtype(true);
    setFormData(prev => ({ ...prev, subtype: '' }));
  };

  const handleCancelNewSubtype = () => {
    setShowNewSubtype(false);
    setFormData(prev => ({ ...prev, newSubtype: '' }));
  };

  const handleAddCode = () => {
    if (formData.composantType && formData.codeContent) {
      const newCode = {
        language: formData.composantType,
        code: formData.codeContent,
        id: Date.now()
      };
      
      setCodes([...codes, newCode]);
      
      // Réinitialiser les champs de code
      setFormData(prev => ({
        ...prev,
        composantType: '',
        codeContent: ''
      }));
    } else {
      setMessage({ type: 'error', text: 'Please select a type and enter the code' });
    }
  };

  const handleRemoveCode = (index) => {
    setCodes(codes.filter((_, i) => i !== index));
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Déterminer la catégorie finale
    const finalType = showNewType ? formData.newType : formData.type;
    
    // Déterminer la sous-catégorie finale
    const finalSubtype = showNewSubtype ? formData.newSubtype : formData.subtype;
    
    if (!finalType || !finalSubtype || !formData.composant || !formData.description) {
      setMessage({ type: 'error', text: 'Please fill in all required fields' });
      return;
    }

    if (codes.length === 0) {
      setMessage({ type: 'error', text: 'Please add at least one code' });
      return;
    }

    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      const dataToSave = {
        ...formData,
        type: finalType,
        subtype: finalSubtype,
        codes
      };

      console.log('📤 Données à sauvegarder:', dataToSave);

      const result = await formService.saveComposant(dataToSave);
      
      setMessage({ 
        type: 'success', 
        text: `Composant "${formData.composant}" créé avec succès! ID: ${result.composantId}` 
      });

      // Réinitialiser le formulaire
      setFormData({
        type: '',
        subtype: '',
        newSubtype: '',
        newType: '',
        composant: '',
        description: '',
        composantType: '',
        codeContent: ''
      });
      setCodes([]);
      setShowNewSubtype(false);
      setShowNewType(false);

    } catch (error) {
      setMessage({ 
        type: 'error', 
        text: `Erreur: ${error.message}` 
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-16 flex flex-col min-h-screen">
      {/* Navbar avec ml-64 pour éviter le sidebar */}
      <div className="sticky top-0 z-40 ml-64">
        <Nav />
      </div>
      
      <div className="flex flex-1">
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
        />

        {/* Contenu principal avec ml-64 pour éviter le sidebar */}
        <main className={`flex-1 overflow-y-auto ml-64 transition-colors duration-300 ${
          isDarkMode ? 'bg-[#0d0d0d] text-white' : 'bg-[#C8DDE7] text-gray-800'
        }`}>
          <div className="max-w-6xl mx-auto p-8">
            <div className={`rounded-xl shadow-lg p-8 transition-colors duration-300 ${
              isDarkMode ? 'bg-[#1a1a1a] text-white border border-gray-700' : 'bg-white text-gray-800'
            }`}>
              <h1 className="text-3xl font-bold mb-8 text-center text-[#145474]"> 
                Add new component  
              </h1>

              {/* Message de statut */}
              {message.text && (
                <div className={`p-4 rounded-lg mb-6 ${
                  message.type === 'success' 
                    ? 'bg-green-100 text-green-800 border border-green-300 dark:bg-green-900 dark:text-green-200 dark:border-green-700' 
                    : 'bg-red-100 text-red-800 border border-red-300 dark:bg-red-900 dark:text-red-200 dark:border-red-700'
                }`}>
                  {message.text}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Première ligne - Catégorie et Sous-catégorie */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Catégorie avec bouton "Autre" */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Category
                    </label>
                    
                    {!showNewType ? (
                      <div className="flex gap-2">
                        <select 
                          name="type" 
                          value={formData.type} 
                          onChange={handleChange}
                          className="flex-1 px-3 py-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-md bg-white dark:bg-[#262626] text-gray-800 dark:text-white"
                          required
                        >
                          <option value="">Select a category</option>
                          {predefinedCategories.map(category => (
                            <option key={category} value={category}>
                              {category}
                            </option>
                          ))}
                        </select>
                        
                        <button 
                          type="button"
                          onClick={handleAddNewType}
                          className="bg-[#2594C4] hover:bg-[#1A7ABF] text-white px-4 py-2 rounded-lg transition-colors"
                        >
                          + Other
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          name="newType"
                          value={formData.newType}
                          onChange={handleChange}
                          placeholder="new category..."
                          className="flex-1 px-3 py-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-md bg-white dark:bg-[#262626] text-gray-800 dark:text-white"
                          required
                        />
                        <button 
                          type="button"
                          onClick={handleCancelNewType}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-4 rounded-lg transition-colors whitespace-nowrap"
                        >
                          ✕
                        </button>
                      </div>
                    )}
                    
                    {showNewType && (
                      <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                        ✅ Creating a new category 
                      </p>
                    )}
                  </div>

                  {/* Sous-catégorie */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Subcategory 
                    </label>
                    
                    {!showNewSubtype ? (
                      <div className="flex gap-2">
                        <select 
                          name="subtype" 
                          value={formData.subtype} 
                          onChange={handleChange}
                          className="flex-1 px-3 py-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-md bg-white dark:bg-[#262626] text-gray-800 dark:text-white"
                          disabled={!formData.type && !showNewType}
                          required
                        >
                          <option value="">Select a subcategory</option>
                          {subCategories.map(subCat => (
                            <option key={subCat} value={subCat}>
                              {subCat}
                            </option>
                          ))}
                        </select>
                        
                        <button 
                          type="button"
                          onClick={handleAddNewSubtype}
                          className="bg-[#2594C4] hover:bg-[#1A7ABF] text-white px-4 py-2 rounded-lg transition-colors"
                          disabled={!formData.type && !showNewType}
                        >
                          + Other
                        </button>
                      </div>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          type="text"
                          name="newSubtype"
                          value={formData.newSubtype}
                          onChange={handleChange}
                          placeholder="Nouvelle sous-catégorie..."
                          className="flex-1 px-3 py-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-md bg-white dark:bg-[#262626] text-gray-800 dark:text-white"
                          required
                        />
                        <button 
                          type="button"
                          onClick={handleCancelNewSubtype}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-4 rounded-lg transition-colors whitespace-nowrap"
                        >
                          ✕
                        </button>
                      </div>
                    )}
                    
                    {showNewSubtype && (
                      <p className="text-sm text-green-600 dark:text-green-400 mt-2">
                        ✅ Creating a new subcategory
                      </p>
                    )}
                  </div>
                </div>

                {/* Deuxième ligne - Nom et Description */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Component name
                    </label>
                    <input 
                      name="composant" 
                      value={formData.composant}
                      onChange={handleChange}
                      placeholder="Ex: PrimaryButton, ProductCard..." 
                      className="w-full px-3 py-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-md bg-white dark:bg-[#262626] text-gray-800 dark:text-white"
                      required
                    />
                    
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 mt-4">
                      Technology type
                    </label>
                    <select 
                      name="composantType" 
                      value={formData.composantType}
                      onChange={handleChange}
                      className="w-full px-4 py-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-md bg-white dark:bg-[#262626] text-gray-800 dark:text-white"
                    >
                      <option value="">Technology type</option>
                      <option value="HTML">Code HTML</option>
                      <option value = "CSS"> Code CSS </option>
                      <option value = "JS">Code JS </option>
                      <option value="REACT">Code REACT</option>
                      <option value="VUE">Code VUE</option>
                      <option value="ANGULAR">Code ANGULAR</option>
                      
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Description
                    </label>
                    <textarea 
                      name="description" 
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Detailed description of the component..." 
                      rows="3" 
                      className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent shadow-md resize-none bg-white dark:bg-[#262626] text-gray-800 dark:text-white"
                      required
                    />
                  </div>
                </div>

                {/* Ajout de code */}
                <div className="border-t border-gray-300 dark:border-gray-600 pt-6">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-lg font-semibold text-gray-800 dark:text-white">Component Codes</h3>
                    <button 
                      type="button"
                      onClick={handleAddCode}
                      className="bg-[#2594C4] hover:bg-[#1A7ABF] text-white px-4 py-2 rounded-lg transition-colors"
                    >
                      + Add Code
                    </button>
                  </div>

                  {/* Champ pour ajouter du code */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                    <select 
                      value={formData.composantType}
                      onChange={(e) => setFormData(prev => ({ ...prev, composantType: e.target.value }))}
                      className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white dark:bg-[#262626] text-gray-800 dark:text-white"
                    >
                      <option value="">Select a language</option>
                      <option value="HTML">HTML</option>
                      <option value ="CSS">CSS </option>
                      <option value ="JS">JS </option>
                      <option value="REACT">REACT</option>
                      <option value="VUE">VUE</option>
                      <option value="ANGULAR">ANGULAR</option>
                    </select>
                    
                    <div className="flex gap-2">
                      <textarea
                        value={formData.codeContent}
                        onChange={(e) => setFormData(prev => ({ ...prev, codeContent: e.target.value }))}
                        placeholder="Paste your code here..."
                        rows="2"
                        className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none bg-white dark:bg-[#262626] text-gray-800 dark:text-white"
                      />
                    </div>
                  </div>

                  {/* Liste des codes ajoutés - CHAQUE CODE A SON PROPRE SCROLL */}
                  <div className="space-y-4 max-h-96 overflow-y-auto p-2">
                    {codes.map((code, index) => (
                      <div key={code.id} className={`p-4 rounded-lg shadow-md relative border ${
                        isDarkMode ? 'bg-[#262626] border-gray-600' : 'bg-gray-50 border-gray-300'
                      }`}>
                        <div className="flex justify-between items-start mb-2">
                          <span className={`px-2 py-1 rounded text-sm font-medium ${
                            isDarkMode ? 'bg-blue-900 text-blue-200' : 'bg-blue-100 text-blue-800'
                          }`}>
                            {code.language}
                          </span>
                          <button 
                            type="button" 
                            onClick={() => handleRemoveCode(index)}
                            className="bg-red-500 hover:bg-red-600 text-white p-1 rounded-full transition-colors"
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                              <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                            </svg>
                          </button>
                        </div>
                        {/* CHAQUE BLOC DE CODE A SON PROPRE SCROLL */}
                        <div className="max-h-48 overflow-y-auto overflow-x-auto">
                          <pre className={`text-sm p-3 rounded border ${
                            isDarkMode ? 'bg-[#1a1a1a] border-gray-700 text-gray-300' : 'bg-white border-gray-300 text-gray-800'
                          }`}>
                            <code>{code.code}</code>
                          </pre>
                        </div>
                      </div>
                    ))}
                    
                  </div>
                </div>

                {/* Bouton de soumission */}
                <div className="flex justify-center pt-6">
                  <button 
                    type="submit" 
                    disabled={loading}
                    className={`px-20 py-3 font-medium rounded-lg shadow-md transition-colors duration-200 transform focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                      loading 
                        ? 'bg-gray-400 cursor-not-allowed' 
                        : 'bg-[#145474] hover:bg-[#0f4258] hover:scale-105 focus:ring-[#145474]'
                    } text-white`}
                  >
                    {loading ? <span className="flex items-center"><FaSpinner className="animate-spin mr-2" /> Enregistrement...</span> : <span className="flex items-center"><FaSave className="mr-2" /> Save the Component </span>}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </main>
      </div>
      <MyFooter/>
    </div>
  );
}