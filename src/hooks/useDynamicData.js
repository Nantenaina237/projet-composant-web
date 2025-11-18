import { useState, useEffect } from 'react';
import { dynamicDataService } from '../services/dynamicDataService';

export const useDynamicData = () => {
  const [menu, setMenu] = useState([]);
  const [composants, setComposants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Charger le menu et les données
  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const [menuData, composantsData] = await Promise.all([
        dynamicDataService.getCategoriesForMenu(),
        dynamicDataService.getAllComposants()
      ]);
      
      setMenu(menuData);
      setComposants(composantsData);
    } catch (err) {
      setError(err.message);
      console.error('Erreur chargement données:', err);
    } finally {
      setLoading(false);
    }
  };

  // Charger les données d'un composant spécifique
  const loadComposantData = async (composantName) => {
    try {
      return await dynamicDataService.getComposantData(composantName);
    } catch (error) {
      console.error('Erreur chargement composant:', error);
      return null;
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return {
    menu,
    composants,
    loading,
    error,
    loadComposantData,
    refetch: loadData
  };
};