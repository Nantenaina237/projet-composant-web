import { useState } from 'react';
import { useTransformedData } from './useTransformedData';

export const useSearch = () => {
    const { Composants } = useTransformedData();
    const [searchResults, setSearchResults] = useState([]);
    const [isSearchOpen, setIsSearchOpen] = useState(false);

    // Fonction de recherche
    const performSearch = (query) => {
        if (!query.trim()) {
            setSearchResults([]);
            setIsSearchOpen(false);
            return;
        }

        const results = Composants.filter(composantObj => {
            const composantName = Object.keys(composantObj)[0];
            const composantData = composantObj[composantName][0];
            
            const searchFields = [
                composantName?.toLowerCase(),
                composantData?.description?.toLowerCase(),
                composantData?.category?.toLowerCase(),
                composantData?.subcategory?.toLowerCase()
            ];

            const searchTerm = query.toLowerCase();
            return searchFields.some(field => field?.includes(searchTerm));
        });

        setSearchResults(results);
        setIsSearchOpen(results.length > 0);
    };

    const clearSearch = () => {
        setSearchResults([]);
        setIsSearchOpen(false);
    };

    return {
        searchResults,
        isSearchOpen,
        setIsSearchOpen,
        performSearch,
        clearSearch
    };
};