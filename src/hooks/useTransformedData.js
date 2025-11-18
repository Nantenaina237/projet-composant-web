import { useState, useEffect } from 'react';
import { dataTransformerService } from '../services/dataTransformerService';

export const useTransformedData = () => {
  const [data, setData] = useState({ Menu: [], Composants: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadData = async () => {
    try {
      setLoading(true);
      setError(null);
      const transformedData = await dataTransformerService.getTransformedData();
      setData(transformedData);
    } catch (err) {
      setError(err.message);
      console.error('Erreur chargement données transformées:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  return {
    Menu: data.Menu,
    Composants: data.Composants,
    loading,
    error,
    refetch: loadData
  };
};