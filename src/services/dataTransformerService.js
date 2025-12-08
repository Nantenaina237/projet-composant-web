// services/dataTransformerService.js
import { api } from './api';
import React from 'react';

// Import du composant ReactLivePreview
import ReactLivePreview from '../components/ReactLivePreview';
// Import du composant HtmlWithScripts
import HtmlWithScripts from '../components/HtmlWithScripts';

export const dataTransformerService = {
  async getTransformedData() {
    try {
      console.log('🔄 Récupération des données depuis l\'API...');
      
      // Récupérer les composants
      const composants = await api.get('/composants');
      console.log('📦 Composants récupérés:', composants);

      // Pour chaque composant, récupérer ses codes et autres variantes
      const composantsAvecDetails = await Promise.all(
        composants.map(async (composant) => {
          try {
            console.log(`🔍 Récupération détails pour ${composant.Nom} (ID: ${composant.IdComposant})`);
            
            // Récupérer les codes du composant
            let codes = [];
            try {
              const codesResponse = await api.get('/codes');
              codes = codesResponse.filter(code => code.IdComposant === composant.IdComposant);
              console.log(`📄 Codes trouvés pour ${composant.Nom}:`, codes.length);
            } catch (error) {
              console.error(`❌ Erreur codes pour ${composant.Nom}:`, error);
            }
            
            // Récupérer les autres variantes
            let autres = [];
            try {
              const autresResponse = await api.get('/autres');
              autres = autresResponse.filter(autre => autre.IdComposant === composant.IdComposant);
              console.log(`🔄 Variantes trouvées pour ${composant.Nom}:`, autres.length);
            } catch (error) {
              console.error(`❌ Erreur variantes pour ${composant.Nom}:`, error);
            }
            
            // Pour chaque autre variante, récupérer ses codes
            const autresAvecCodes = await Promise.all(
              autres.map(async (autre) => {
                try {
                  const codesAutreResponse = await api.get('/codeautres');
                  const codesAutre = codesAutreResponse.filter(code => code.IdAutre === autre.IdAutre);
                  console.log(`📄 Codes variante ${autre.Titreautre}:`, codesAutre.length);
                  return {
                    ...autre,
                    codes: codesAutre || []
                  };
                } catch (error) {
                  console.error(`❌ Erreur codes pour variante ${autre.IdAutre}:`, error);
                  return { ...autre, codes: [] };
                }
              })
            );

            const result = {
              ...composant,
              codes: codes || [],
              autres: autresAvecCodes || []
            };

            console.log(`✅ Détails complets pour ${composant.Nom}:`, {
              category: result.Category,
              subcategory: result.Titre,
              codes: result.codes.length,
              variantes: result.autres.length
            });

            return result;
          } catch (error) {
            console.error(`❌ Erreur détails pour ${composant.Nom}:`, error);
            return {
              ...composant,
              codes: [],
              autres: []
            };
          }
        })
      );

      console.log('🎯 Données finales avec détails:', composantsAvecDetails);

      const transformedData = {
        Menu: this.generateMenu(composantsAvecDetails),
        Composants: this.generateComposants(composantsAvecDetails)
      };

      console.log('🏁 Transformation terminée:', {
        menuSections: transformedData.Menu.length,
        composants: transformedData.Composants.length
      });

      return transformedData;
    } catch (error) {
      console.error('❌ Erreur transformation données:', error);
      return this.getFallbackData();
    }
  },

  generateMenu(composants) {
    console.log('📋 Génération du menu avec', composants.length, 'composants');
    
    // Grouper les composants par catégorie et sous-catégorie
    const categoriesMap = {};
    
    composants.forEach(composant => {
      const category = composant.Category;
      const subcategory = composant.Titre; // Sous-catégorie
      
      if (!categoriesMap[category]) {
        categoriesMap[category] = new Set(); // Utiliser un Set pour éviter les doublons
      }
      
      // Ajouter la sous-catégorie (pas les noms de composants)
      categoriesMap[category].add(subcategory);
    });

    // Transformer en format menu avec sous-catégories
    const dynamicMenu = Object.keys(categoriesMap).map(category => ({
      name: category,
      children: Array.from(categoriesMap[category]) // Convertir le Set en Array
    }));

    console.log('📊 Menu avec sous-catégories généré:', dynamicMenu);
    return dynamicMenu;
  },

  generateComposants(composants) {
    console.log('🔨 Génération des composants transformés pour', composants.length, 'composants');
    
    const transformed = composants.map(composant => {
      const composantKey = composant.Nom;

      // DEBUG: Vérifier les données
      console.log(`📝 Traitement du composant: ${composantKey}`, {
        id: composant.IdComposant,
        category: composant.Category,
        subcategory: composant.Titre,
        codes: composant.codes?.length || 0,
        autres: composant.autres?.length || 0
      });

      const composantData = {
        name: composant.Nom,
        description: composant.Description,
        category: composant.Category,
        subcategory: composant.Titre, // Ajout de la sous-catégorie
        explication: this.generateExplication(composant),
        view: this.generateView(composant),
        codeSnippet: this.generateCodeSnippet(composant.codes || []),
        simple_description: this.generateSimpleDescription(composant),
        autre: this.generateAutres(composant.autres || [])
      };

      console.log(`✅ Données générées pour ${composantKey}:`, {
        category: composantData.category,
        subcategory: composantData.subcategory,
        viewType: typeof composantData.view,
        snippets: composantData.codeSnippet?.length || 0,
        variantes: composantData.autre?.length || 0
      });

      return {
        [composantKey]: [composantData]
      };
    });

    console.log('✅ Composants transformés:', transformed.length);
    return transformed;
  },

  generateExplication(composant) {
    return `Ce composant ${composant.Nom} fait partie de la catégorie ${composant.Category} > ${composant.Titre}. ${composant.Description}`;
  },

  generateView(composant) {
    // -------------------------------
    // 1) Récupérer les différents codes
    // -------------------------------
    const reactCode = composant.codes?.find(code =>
        code.language?.toUpperCase() === "REACT"
    )?.Code;

    const htmlCode = composant.codes?.find(code =>
        code.language?.toUpperCase() === "HTML"
    )?.Code;

    const cssCode = composant.codes?.find(code =>
        code.language?.toUpperCase() === "CSS"
    )?.Code;

    const jsCode = composant.codes?.find(code =>
        code.language?.toUpperCase() === "JS"
    )?.Code;


    // -------------------------------
    // 2) Logging (comme tu avais déjà)
    // -------------------------------
    console.log(`👀 Génération view pour ${composant.Nom}:`, {
        hasReact: !!reactCode,
        hasHTML: !!htmlCode,
        hasCSS: !!cssCode,
        hasJS: !!jsCode,
        reactCodeLength: reactCode?.length || 0,
        htmlCodeLength: htmlCode?.length || 0,
        cssCodeLength: cssCode?.length || 0,
        jsCodeLength: jsCode?.length || 0,
        isFullHTML: htmlCode?.includes("<!DOCTYPE") || htmlCode?.includes("<html"),
    });


    // -------------------------------
    // 3) PRIORITÉ: HTML COMPLET (Chart.js, scripts, doctype, etc.)
    // -------------------------------
    if (htmlCode && (
        htmlCode.includes("<!DOCTYPE") ||
        htmlCode.includes("<html") ||
        htmlCode.includes("chart.js") ||
        jsCode || cssCode // maintenant HTML+CSS+JS ensemble
    )) {
        console.log(`🌐 Détection HTML complet pour ${composant.Nom}`);

        const FullHtmlComponent = () => (
            <div className="full-html-preview w-full">
                <HtmlWithScripts
                    htmlContent={htmlCode || ""}
                    cssContent={cssCode || ""}
                    jsContent={jsCode || ""}
                />
            </div>
        );

        return <FullHtmlComponent />;
    }


    // -------------------------------
    // 4) PRIORITÉ au React (si pas HTML complet)
    // -------------------------------
    if (reactCode) {
        try {
            const ReactPreview = () => (
                <ReactLivePreview
                    reactCode={reactCode}
                    componentName={composant.Nom}
                />
            );
            return <ReactPreview />;
        } catch (error) {
            console.error(`❌ Erreur preview React pour ${composant.Nom}:`, error);
            // Continue fallback
        }
    }


    // -------------------------------
    // 5) Fallback simple HTML (sans scripts)
    // -------------------------------
    if (htmlCode) {
        const HtmlRenderer = () => (
            <div className="html-preview w-full p-4 border rounded-lg bg-white">
                <div dangerouslySetInnerHTML={{ __html: htmlCode }} />
            </div>
        );
        return <HtmlRenderer />;
    }


    // -------------------------------
    // 6) Fallback final si aucun code
    // -------------------------------
    return this.getFallbackView(composant);
},


  generateCodeSnippet(codes) {
    console.log('💻 Génération snippets pour', codes.length, 'codes');
    
    const snippets = [];
    const languages = ['HTML','CSS','JS', 'REACT', 'VUE', 'ANGULAR'];
    
    languages.forEach(language => {
      const code = codes.find(c => 
        c.language && c.language.toUpperCase() === language
      );
      
      if (code && code.Code) {
        console.log(`✅ Code ${language} trouvé:`, code.Code.length, 'caractères');
        snippets.push({
          [language]: code.Code
        });
      } else {
        console.log(`❌ Code ${language} non trouvé`);
        snippets.push({
          [language]: `// Code ${language} non disponible pour le moment\n// Ajoutez ce code dans la base de données pour l'aperçu live`
        });
      }
    });

    console.log('📄 Snippets générés:', snippets.length);
    return snippets;
  },

  generateSimpleDescription(composant) {
    return `Composant ${composant.Nom} - ${composant.Category} > ${composant.Titre} - ${composant.Description}`;
  },

  generateAutres(autres) {
    console.log('🔄 Génération variantes:', autres.length);
    
    if (autres && autres.length > 0) {
      return autres.map(autre => {
        const htmlCode = autre.codes?.find(c => 
          c.Language && c.Language.toUpperCase() === 'HTML'
        )?.Code;

        const reactCode = autre.codes?.find(c =>
          c.Language && c.Language.toUpperCase() === 'REACT'
        )?.Code;

        console.log(`📋 Variante ${autre.Titreautre}:`, {
          hasHTML: !!htmlCode,
          hasReact: !!reactCode,
          codesCount: autre.codes?.length || 0
        });

        // Utiliser React si disponible, sinon HTML
        let varianteView;
        if (reactCode) {
          varianteView = <ReactLivePreview reactCode={reactCode} componentName={autre.Titreautre} />;
        } else if (htmlCode) {
          varianteView = (
            <div className="p-4 border rounded bg-blue-50">
              <div className="font-semibold mb-2">Variante: {autre.Titreautre}</div>
              <div 
                className="mt-2"
                dangerouslySetInnerHTML={{ __html: htmlCode }}
              />
            </div>
          );
        } else {
          varianteView = (
            <div className="p-4 border rounded bg-gray-50">
              <div className="font-semibold mb-2">Variante: {autre.Titreautre}</div>
              <div className="text-sm text-gray-600">
                Aucun aperçu disponible pour cette variante
              </div>
            </div>
          );
        }

        return {
          titre: autre.Titreautre || 'Titre composant',
          description: autre.Descriptionautre || 'description composant',
          view: varianteView,
          codeSnippet: this.generateAutreCodeSnippet(autre.codes || []),
          recomandation: 'Variante disponible'
        };
      });
    }

    console.log('📋 Aucune variante, utilisation des valeurs par défaut');
    return [
      {
        titre: 'Variante Standard',
        description: 'Version de base du composant',
        view: <div className="p-4 border rounded bg-blue-50 text-blue-800">Variante Standard - Aucun code spécifique</div>,
        codeSnippet: [
          { HTML: `<!-- Code HTML variante standard -->` },
          { REACT: `// Code React variante standard` },
          { VUE: `// Code Vue variante standard` },
          { ANGULAR: `// Code Angular variante standard` }
        ],
        recomandation: 'Recommandé pour les utilisations courantes'
      }
    ];
  },

  generateAutreCodeSnippet(codes) {
    const snippets = [];
    const languages = ['HTML','CSS','JS', 'REACT', 'VUE', 'ANGULAR'];
    
    languages.forEach(language => {
      const code = codes.find(c => 
        c.Language && c.Language.toUpperCase() === language
      );
      
      if (code && code.Code) {
        snippets.push({
          [language]: code.Code
        });
      } else {
        snippets.push({
          [language]: `// Code ${language} non disponible pour cette variante`
        });
      }
    });

    return snippets;
  },

  getFallbackView(composant) {
    return (
      <div className="p-4 border-2 border-dashed border-gray-300 rounded-lg text-center text-gray-500 bg-gray-50">
        <div className="text-lg mb-2">📝</div>
        <p>Composant {composant.Nom}</p>
        <p className="text-sm mt-2">Aucun code disponible pour l'aperçu</p>
        <p className="text-xs mt-1">
          Catégorie: {composant.Category}  {composant.Titre}
        </p>
        <p className="text-xs mt-1">
          Ajoutez du code HTML ou React pour voir l'aperçu live
        </p>
      </div>
    );
  },

  getFallbackData() {
    console.log('🔄 Utilisation des données de fallback');
    return {
      Menu: [
        {
          name: 'COMPOSANTS',
          children: ['Bouton', 'Alert', 'SearchInput']
        },
        {
          name: 'GRID',
          children: ['Container', 'Items']
        },
        {
          name: 'NAVIGATION',
          children: ['Navbar', 'Footer']
        }
      ],
      Composants: [
        {
          PrimaryButton: [
            {
              name: 'PrimaryButton',
              description: 'Bouton principal par défaut',
              category: 'COMPOSANTS',
              subcategory: 'Bouton',
              explication: 'Composant de fallback - Vérifiez la connexion à la base de données',
              view: (
                <div className="p-4 border-2 border-dashed border-red-300 rounded-lg text-center text-red-500 bg-red-50">
                  <p>⚠️ Données de fallback</p>
                  <p className="text-sm mt-2">Problème de connexion à la base de données</p>
                </div>
              ),
              codeSnippet: [
                { HTML: `<!-- Données de fallback -->` },
                { REACT: `// Données de fallback` },
                { VUE: `// Données de fallback` },
                { ANGULAR: `// Données de fallback` }
              ],
              simple_description: 'Données de secours',
              autre: []
            }
          ]
        }
      ]
    };
  }
};