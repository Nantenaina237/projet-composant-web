import React, { useState } from 'react';
import parse from 'html-react-parser';

const HTMLToReactConverter = () => {
  const [htmlInput, setHtmlInput] = useState('');
  const [reactOutput, setReactOutput] = useState('');
  const [showOutput, setShowOutput] = useState(false);
  const [conversionHistory, setConversionHistory] = useState([]);

  // Exemples prédéfinis
  const examples = [
    {
      name: "Bouton simple",
      html: `<button class="btn btn-primary">Cliquez-moi</button>`
    },
    {
      name: "Formulaire",
      html: `
<form class="form">
  <div class="form-group">
    <label for="email">Email:</label>
    <input type="email" id="email" class="form-control" placeholder="Entrez votre email" />
  </div>
  <div class="form-group">
    <label for="message">Message:</label>
    <textarea id="message" class="form-control" rows="3"></textarea>
  </div>
  <button type="submit" class="btn btn-success">Envoyer</button>
</form>
      `
    },
    {
      name: "Carte produit",
      html: `
<div class="card" style="width: 18rem;">
  <img src="/image.jpg" class="card-img-top" alt="Produit">
  <div class="card-body">
    <h5 class="card-title">Nom du produit</h5>
    <p class="card-text">Description du produit avec des détails intéressants.</p>
    <p class="price">$29.99</p>
    <a href="#" class="btn btn-primary">Acheter maintenant</a>
  </div>
</div>
      `
    }
  ];

  const handleConvert = () => {
    if (!htmlInput.trim()) {
      alert('Veuillez entrer du code HTML à convertir');
      return;
    }

    try {
      // Conversion avec options de remplacement
      const options = {
        replace: (domNode) => {
          // Remplacer class par className
          if (domNode.attribs && domNode.attribs.class) {
            domNode.attribs.className = domNode.attribs.class;
            delete domNode.attribs.class;
          }

          // Remplacer for par htmlFor
          if (domNode.attribs && domNode.attribs.for) {
            domNode.attribs.htmlFor = domNode.attribs.for;
            delete domNode.attribs.for;
          }

          // Gérer les styles inline
          if (domNode.attribs && domNode.attribs.style) {
            const styleString = domNode.attribs.style;
            const styleObject = {};
            styleString.split(';').forEach(style => {
              const [key, value] = style.split(':');
              if (key && value) {
                const camelCaseKey = key.trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
                styleObject[camelCaseKey] = value.trim();
              }
            });
            domNode.attribs.style = styleObject;
          }

          return undefined;
        }
      };

      const parsedReact = parse(htmlInput, options);
      
      // Générer le code source React
      const reactCode = generateReactCode(htmlInput);
      
      setReactOutput(reactCode);
      setShowOutput(true);

      // Ajouter à l'historique
      setConversionHistory(prev => [
        {
          id: Date.now(),
          html: htmlInput,
          react: reactCode,
          timestamp: new Date().toLocaleTimeString()
        },
        ...prev.slice(0, 4) // Garder seulement les 5 dernières conversions
      ]);

    } catch (error) {
      setReactOutput(`Erreur de conversion: ${error.message}`);
      setShowOutput(true);
    }
  };

  const generateReactCode = (html) => {
    let reactCode = html
      // Remplacer class par className
      .replace(/class=/g, 'className=')
      // Remplacer for par htmlFor
      .replace(/for=/g, 'htmlFor=')
      // Convertir les styles inline
      .replace(/style="([^"]*)"/g, (match, style) => {
        const styleObject = {};
        style.split(';').forEach(styleRule => {
          const [key, value] = styleRule.split(':');
          if (key && value) {
            const camelCaseKey = key.trim().replace(/-([a-z])/g, (g) => g[1].toUpperCase());
            styleObject[camelCaseKey] = value.trim();
          }
        });
        return `style={${JSON.stringify(styleObject)}}`;
      })
      // Fermer les balises auto-fermantes
      .replace(/<(\w+)([^>]*)(?<!\/)>/g, (match, tag, attributes) => {
        const selfClosingTags = ['img', 'input', 'br', 'hr', 'meta', 'link'];
        if (selfClosingTags.includes(tag.toLowerCase())) {
          return `<${tag}${attributes} />`;
        }
        return match;
      });

    return reactCode;
  };

  const handleExampleClick = (exampleHtml) => {
    setHtmlInput(exampleHtml);
  };

  const handleClear = () => {
    setHtmlInput('');
    setShowOutput(false);
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(reactOutput);
    alert('Code React copié dans le presse-papier !');
  };

  return (
    <div className="container mx-auto p-4 max-w-6xl">
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-600">
        Convertisseur HTML vers React
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Section d'entrée */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Code HTML</h2>
              <div className="space-x-2">
                <button
                  onClick={handleClear}
                  className="px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600 text-sm"
                >
                  Effacer
                </button>
                <button
                  onClick={handleConvert}
                  className="px-4 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 text-sm"
                >
                  Convertir
                </button>
              </div>
            </div>
            
            <textarea
              value={htmlInput}
              onChange={(e) => setHtmlInput(e.target.value)}
              placeholder="Collez ou écrivez votre code HTML ici..."
              className="w-full h-64 p-3 border border-gray-300 rounded-md font-mono text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              spellCheck="false"
            />
          </div>

          {/* Exemples rapides */}
          <div className="bg-white rounded-lg shadow-lg p-6">
            <h3 className="text-lg font-semibold mb-3 text-gray-800">Exemples rapides</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
              {examples.map((example, index) => (
                <button
                  key={index}
                  onClick={() => handleExampleClick(example.html)}
                  className="p-2 bg-gray-100 hover:bg-gray-200 rounded text-sm text-left truncate"
                  title={example.name}
                >
                  {example.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Section de sortie */}
        <div className="space-y-4">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800">Code React</h2>
              {showOutput && (
                <button
                  onClick={handleCopyToClipboard}
                  className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700 text-sm"
                >
                  Copier
                </button>
              )}
            </div>
            
            <div className="min-h-64 max-h-96 overflow-auto">
              {showOutput ? (
                <pre className="bg-gray-900 text-green-400 p-4 rounded-md text-sm whitespace-pre-wrap overflow-auto">
                  {reactOutput}
                </pre>
              ) : (
                <div className="h-64 flex items-center justify-center text-gray-500 border-2 border-dashed border-gray-300 rounded-md">
                  Le code React converti apparaîtra ici
                </div>
              )}
            </div>
          </div>

          {/* Aperçu en temps réel */}
          {showOutput && (
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold mb-3 text-gray-800">Aperçu</h3>
              <div className="border-2 border-gray-200 rounded-md p-4 min-h-32 bg-gray-50">
                {parse(htmlInput)}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Historique des conversions */}
      {conversionHistory.length > 0 && (
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h3 className="text-lg font-semibold mb-4 text-gray-800">Historique des conversions</h3>
          <div className="space-y-3">
            {conversionHistory.map((item) => (
              <div key={item.id} className="border border-gray-200 rounded-md p-3 hover:bg-gray-50">
                <div className="flex justify-between items-start mb-2">
                  <span className="text-sm text-gray-500">{item.timestamp}</span>
                  <button
                    onClick={() => {
                      setHtmlInput(item.html);
                      setReactOutput(item.react);
                      setShowOutput(true);
                    }}
                    className="px-2 py-1 bg-blue-100 text-blue-600 rounded text-xs hover:bg-blue-200"
                  >
                    Recharger
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <div className="text-xs bg-gray-100 p-2 rounded truncate">
                    {item.html.substring(0, 100)}...
                  </div>
                  <div className="text-xs bg-green-100 p-2 rounded truncate">
                    {item.react.substring(0, 100)}...
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Instructions */}
      <div className="mt-8 bg-blue-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold mb-3 text-blue-800">Comment utiliser</h3>
        <ul className="list-disc list-inside space-y-1 text-blue-700 text-sm">
          <li>Collez ou écrivez votre code HTML dans la zone de gauche</li>
          <li>Cliquez sur "Convertir" pour générer le code React correspondant</li>
          <li>Utilisez "Copier" pour copier le code React généré</li>
          <li>Les exemples rapides vous aident à démarrer</li>
          <li>L'aperçu montre le rendu visuel de votre code</li>
        </ul>
      </div>
    </div>
  );
};

export default HTMLToReactConverter;