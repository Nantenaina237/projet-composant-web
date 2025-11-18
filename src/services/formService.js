// services/formService.js
import { api } from './api';

export const formService = {
  // Sauvegarder un nouveau composant avec ses codes
  async saveComposant(formData) {
    try {
      console.log('💾 Sauvegarde du composant:', formData);

      // 1. Créer le composant principal
      const composantData = {
        Category: formData.type,
        Titre: formData.subtype, // Sous-catégorie
        Nom: formData.composant,
        Description: formData.description
      };

      console.log('📤 Envoi du composant:', composantData);
      const composantResponse = await api.post('/composants', composantData);
      console.log('✅ Composant créé:', composantResponse);

      const composantId = composantResponse.IdComposant;

      // 2. Sauvegarder les codes
      if (formData.codes && formData.codes.length > 0) {
        console.log('📤 Envoi des codes:', formData.codes);
        const codesPromises = formData.codes.map(codeData => 
          api.post('/codes', {
            language: codeData.language,
            Code: codeData.code,
            IdComposant: composantId
          })
        );

        const codesResults = await Promise.all(codesPromises);
        console.log('✅ Codes sauvegardés:', codesResults);
      }

      // 3. Sauvegarder les autres variantes si elles existent
      if (formData.autres && formData.autres.length > 0) {
        console.log('📤 Envoi des variantes:', formData.autres);
        
        for (const autre of formData.autres) {
          const autreResponse = await api.post('/autres', {
            Titreautre: autre.titre,
            Descriptionautre: autre.description,
            IdComposant: composantId
          });

          console.log('✅ Variante créée:', autreResponse);

          // Sauvegarder les codes des autres variantes
          if (autre.codes && autre.codes.length > 0) {
            const autreCodesPromises = autre.codes.map(codeData =>
              api.post('/codeautres', {
                Language: codeData.language,
                Code: codeData.code,
                IdAutre: autreResponse.IdAutre
              })
            );
            await Promise.all(autreCodesPromises);
            console.log('✅ Codes variante sauvegardés');
          }
        }
      }

      return { 
        success: true, 
        composantId,
        message: `Composant "${formData.composant}" créé avec succès!` 
      };
    } catch (error) {
      console.error('❌ Erreur sauvegarde composant:', error);
      throw new Error(`Impossible de sauvegarder le composant: ${error.message}`);
    }
  },

  // Récupérer toutes les catégories disponibles (maintenant prédéfinies)
  async getCategories() {
    try {
      // Retourner les catégories prédéfinies
      return ['COMPOSANTS', 'GRID', 'NAVIGATION', 'PAGE COMPLET', 'FORMES', 'AUTRE'];
    } catch (error) {
      console.error('Erreur chargement catégories:', error);
      return ['COMPOSANTS', 'GRID', 'NAVIGATION', 'PAGE COMPLET', 'FORMES', 'AUTRE'];
    }
  },

  // Récupérer les sous-catégories pour une catégorie (maintenant prédéfinies + dynamiques)
  async getSubCategories(category) {
    try {
      // Sous-catégories prédéfinies
      const predefinedSubs = {
        'COMPOSANTS': ['Bouton', 'Button group', 'Placeholder', 'Alert', 'SearchInput', 'Accordeon'],
        'GRID': ['Container', 'Items', 'Lines', 'Tracks'],
        'NAVIGATION': ['Breadcumb', 'Footer', 'Navbar', 'Pagination', 'Sidebar', 'Sidenav', 'Menu'],
        'PAGE COMPLET': ['Login', 'Sign up', '404 Error', 'Blank page', 'Page white', 'Dashboard'],
        'FORMES': ['Overview', 'Autocomplete', 'File', 'Input fields', 'Input group', 'Select', 'DataTimepick', 'Champ de recherche', 'Validation'],
        'AUTRE': ['Autre...']
      };

      // Récupérer aussi les sous-catégories existantes en base
      const composants = await api.get('/composants');
      const existingSubs = [...new Set(
        composants
          .filter(comp => comp.Category === category)
          .map(comp => comp.Titre)
      )];

      // Combiner prédéfinies et existantes, supprimer les doublons
      const allSubs = [...new Set([
        ...(predefinedSubs[category] || []),
        ...existingSubs
      ])];

      return allSubs;
    } catch (error) {
      console.error('Erreur chargement sous-catégories:', error);
      // Retourner les prédéfinies en fallback
      const predefinedSubs = {
        'COMPOSANTS': ['Bouton', 'Button group', 'Placeholder', 'Alert', 'SearchInput', 'Accordeon'],
        'GRID': ['Container', 'Items', 'Lines', 'Tracks'],
        'NAVIGATION': ['Breadcumb', 'Footer', 'Navbar', 'Pagination', 'Sidebar', 'Sidenav', 'Menu'],
        'PAGE COMPLET': ['Login', 'Sign up', '404 Error', 'Blank page', 'Page white', 'Dashboard'],
        'FORMES': ['Overview', 'Autocomplete', 'File', 'Input fields', 'Input group', 'Select', 'DataTimepick', 'Champ de recherche', 'Validation'],
        'AUTRE': ['Autre...']
      };
      return predefinedSubs[category] || [];
    }
  },

  // Vérifier si un composant existe déjà
  async checkComposantExists(composantName) {
    try {
      const composants = await api.get('/composants');
      return composants.some(comp => comp.Nom === composantName);
    } catch (error) {
      console.error('Erreur vérification composant:', error);
      return false;
    }
  }
};