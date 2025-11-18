import { api } from './api';

export const dynamicDataService = {
  // Récupérer tous les composants avec leurs codes
  async getAllComposants() {
    try {
      const data = await api.get('/composants');
      return data;
    } catch (error) {
      console.error('Erreur chargement composants:', error);
      throw new Error('Impossible de charger les composants depuis le serveur');
    }
  },

  // Récupérer les catégories pour le menu
  async getCategoriesForMenu() {
    try {
      const composants = await this.getAllComposants();
      
      // Grouper par catégorie
      const categoriesMap = {};
      composants.forEach(composant => {
        if (!categoriesMap[composant.Category]) {
          categoriesMap[composant.Category] = [];
        }
        categoriesMap[composant.Category].push(composant.Nom);
      });

      // Transformer en format menu
      const menu = Object.keys(categoriesMap).map(category => ({
        name: category,
        children: categoriesMap[category]
      }));

      return menu;
    } catch (error) {
      console.error('Erreur chargement menu:', error);
      // Retourner un menu par défaut en cas d'erreur
      return [
        { name: 'UI', children: ['PrimaryButton', 'ProductCard'] },
        { name: 'Formulaire', children: ['SearchInput'] },
        { name: 'Navigation', children: ['SidebarMenu'] }
      ];
    }
  },

  // Récupérer les données d'un composant spécifique
  async getComposantData(composantName) {
    try {
      const composants = await this.getAllComposants();
      const composant = composants.find(comp => comp.Nom === composantName);
      
      if (!composant) {
        console.warn(`Composant ${composantName} non trouvé`);
        return this.getFallbackComposantData(composantName);
      }

      // Formater comme votre structure originale
      return {
        [composantName]: [
          {
            name: composant.Nom,
            description: composant.Description,
            category: composant.Category,
            explication: `Composant ${composant.Titre} - ${composant.Description}`,
            view: this.generateReactView(composant),
            codeSnippet: this.generateCodeSnippet(composant.codes || []),
            simple_description: composant.Description,
            autre: this.generateAutres(composant.autres || [])
          }
        ]
      };
    } catch (error) {
      console.error('Erreur chargement composant:', error);
      return this.getFallbackComposantData(composantName);
    }
  },

  // Données de fallback si l'API échoue
  getFallbackComposantData(composantName) {
    const fallbackData = {
      Alert: [
        {
          name: 'Alert',
          description: 'Un composant pour afficher des messages d\'alerte ou de notification à l\'utilisateur.',
          category: 'Feedback',
          explication: 'Composant de notification avec différents types d\'alertes.',
          view: (
            <button 
              className="bouton text-white font-medium py-2 px-6 rounded-md transition-colors bg-blue-500 hover:bg-blue-600"
              onClick={() => alert("hello")}
            >
              Test Alert
            </button>
          ),
          codeSnippet: [
            { HTML: '<button class="bouton">Alert</button>' },
            { REACT: 'const Alert = () => <button>Alert</button>;' },
            { VUE: '<template><button>Alert</button></template>' },
            { ANGULAR: '@Component({ template: `<button>Alert</button>` })' }
          ],
          simple_description: 'Composant d\'alerte simple',
          autre: []
        }
      ],
      PrimaryButton: [
        {
          name: 'PrimaryButton',
          description: 'Bouton principal pour les actions importantes.',
          category: 'UI',
          explication: 'Bouton avec styles primaires',
          view: (
            <button className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
              Primary Button
            </button>
          ),
          codeSnippet: [
            { HTML: '<button class="btn-primary">Click me</button>' },
            { REACT: 'const PrimaryButton = () => <button className="btn-primary">Click me</button>;' },
            { VUE: '<template><button class="btn-primary">Click me</button></template>' },
            { ANGULAR: '@Component({ template: `<button class="btn-primary">Click me</button>` })' }
          ],
          simple_description: 'Bouton principal',
          autre: []
        }
      ]
    };

    return fallbackData[composantName] ? { [composantName]: fallbackData[composantName] } : null;
  },

  // Générer la vue React
  generateReactView(composant) {
    const htmlCode = composant.codes?.find(code => code.language === 'HTML')?.Code;
    
    if (htmlCode && htmlCode.includes('button')) {
      const buttonText = htmlCode.match(/<button[^>]*>(.*?)<\/button>/)?.[1] || composant.Nom;
      
      return (
        <button 
          className="bouton text-white font-medium py-2 px-6 rounded-md transition-colors bg-blue-500 hover:bg-blue-600"
          onClick={() => alert(`Composant: ${composant.Nom}`)}
        >
          {buttonText.trim() || composant.Nom}
        </button>
      );
    }
    
    return (
      <div className="p-4 border rounded-lg bg-gray-50 text-center">
        <p className="text-gray-600">Aperçu: {composant.Titre}</p>
        <div 
          className="mt-2 flex justify-center"
          dangerouslySetInnerHTML={{ 
            __html: htmlCode || `<div class="p-4 bg-white rounded border">${composant.Nom}</div>` 
          }}
        />
      </div>
    );
  },

  // Générer les snippets de code
  generateCodeSnippet(codes) {
    const snippets = [];
    
    // Langages dans l'ordre souhaité
    const languages = ['HTML', 'REACT', 'VUE', 'ANGULAR'];
    
    languages.forEach(language => {
      const code = codes.find(c => c.language === language);
      snippets.push({
        [language]: code ? code.Code : `/* Code ${language} pour ce composant */\n// Implémentation ${language} non disponible pour le moment`
      });
    });

    return snippets;
  },

  // Générer les autres variantes
  generateAutres(autres) {
    return autres.map(autre => ({
      titre: autre.Titreautre,
      description: autre.Descriptionautre,
      view: <div className="p-3 border rounded bg-gray-50">Variante: {autre.Titreautre}</div>,
      codeSnippet: (autre.codes || []).map(code => ({
        [code.Language]: code.Code
      })),
      recomandation: 'Variante disponible pour ce composant'
    }));
  }
};