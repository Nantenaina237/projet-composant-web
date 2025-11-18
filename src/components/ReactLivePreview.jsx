import React, { useState, useEffect } from 'react';
import { transform } from '@babel/standalone';

const ReactLivePreview = ({ reactCode, componentName }) => {
  const [Component, setComponent] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const compileAndRender = async () => {
      try {
        setError(null);
        setIsLoading(true);
        
        if (!reactCode || !reactCode.trim()) {
          setComponent(() => () => (
            <div className="p-4 text-orange-500 bg-orange-50 border border-orange-200 rounded">
              Aucun code React fourni
            </div>
          ));
          setIsLoading(false);
          return;
        }

        console.log('🔄 Compilation du code React:', componentName);

        // Préparer le code avec TOUS les hooks React injectés
        const reactHooks = `
          const { 
            useState, 
            useEffect, 
            useRef, 
            useCallback, 
            useMemo, 
            useContext,
            useReducer,
            useImperativeHandle,
            useLayoutEffect,
            useDebugValue
          } = React;
        `;

        let processedCode = reactCode;

        // STRATÉGIE 1: Ajouter les hooks au début du code
        if (!processedCode.includes('import React') && !processedCode.includes('from "react"')) {
          // C'est un composant sans imports, on ajoute les hooks
          processedCode = reactHooks + processedCode;
        } else {
          // C'est un composant avec imports, on les supprime et on ajoute les hooks
          processedCode = processedCode
            .replace(/import\s+.*?from\s+['"][^'"]+['"];?\n?/g, '')
            .replace(/import\s+React[^;]*;/g, '');
          processedCode = reactHooks + processedCode;
        }

        // Gérer les exports
        if (processedCode.includes('export default')) {
          processedCode = processedCode.replace('export default', '');
        }

        console.log('📝 Code transformé:', processedCode);

        try {
          // Compiler avec Babel
          const transformedCode = transform(processedCode, {
            presets: ['react'],
          }).code;

          console.log('✅ Code compilé avec succès');

          // Déterminer le nom du composant
          let componentToCall = 'App';
          const functionMatch = processedCode.match(/function\s+(\w+)/);
          const constMatch = processedCode.match(/const\s+(\w+)\s*=\s*\(\)\s*=>/);
          
          if (functionMatch) componentToCall = functionMatch[1];
          else if (constMatch) componentToCall = constMatch[1];

          // Créer le composant exécutable
          const componentFunction = new Function(
            'React',
            `
            try {
              ${transformedCode}
              return ${componentToCall};
            } catch (error) {
              console.error('Erreur execution:', error);
              throw error;
            }
            `
          );

          const CompiledComponent = componentFunction(React);
          
          if (CompiledComponent && typeof CompiledComponent === 'function') {
            setComponent(() => CompiledComponent);
            console.log('✅ Composant React compilé avec succès');
          } else {
            throw new Error('Le composant compilé n\'est pas une fonction valide');
          }

        } catch (compileError) {
          console.error('❌ Erreur compilation:', compileError);
          throw compileError;
        }

      } catch (err) {
        console.error('❌ Erreur compilation React:', err);
        setError(err.message);
        
        // Fallback: Afficher un message d'erreur clair
        setComponent(() => () => (
          <div className="p-4 border-2 border-dashed border-red-300 rounded-lg text-center text-red-500 bg-red-50">
            <div className="text-lg mb-2">❌</div>
            <p className="font-semibold">Erreur de compilation React</p>
            <p className="text-sm mt-2">{err.message}</p>
            <div className="mt-3 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-700">
              <strong>Solution:</strong> Vérifiez que votre code React est valide
            </div>
            <details className="mt-3 text-left">
              <summary className="cursor-pointer text-sm">Voir le code source</summary>
              <pre className="mt-2 p-2 bg-gray-100 text-xs overflow-auto max-h-40">
                <code>{reactCode}</code>
              </pre>
            </details>
          </div>
        ));
      } finally {
        setIsLoading(false);
      }
    };

    compileAndRender();
  }, [reactCode, componentName]);

  if (isLoading) {
    return (
      <div className="react-preview w-full p-4 border rounded-lg bg-white">
        <div className="flex items-center justify-between mb-3 p-2 bg-blue-50 rounded">
          <div className="flex items-center">
            <span className="text-xs bg-blue-500 text-white px-2 py-1 rounded mr-2">
              ⚛️ REACT
            </span>
            <span className="text-sm text-gray-700">{componentName}</span>
          </div>
          <span className="text-xs text-gray-500">
            Compilation...
          </span>
        </div>
        <div className="flex items-center justify-center h-32 text-gray-500">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-500 mr-2"></div>
          Compilation du composant React...
        </div>
      </div>
    );
  }

  return (
    <div className="react-live-preview w-full">

      <div className="preview-container border rounded-lg bg-white p-4 min-h-[200px]">
        {Component ? (
          <div className="react-rendered-component">
            <Component />
          </div>
        ) : (
          <div className="text-center text-gray-500">
            <div className="text-2xl mb-2">❌</div>
            <p>Impossible de charger le composant</p>
          </div>
        )}
      </div>

      {/* Affichage du code source */}
      <details className="mt-4 border rounded-lg">
        <summary className="cursor-pointer p-3 bg-gray-50 font-medium text-gray-700">
          📋 Code source React
        </summary>
        <pre className="p-4 bg-gray-900 text-green-400 text-xs overflow-auto max-h-60">
          <code>{reactCode}</code>
        </pre>
      </details>

      {/* Messages d'erreur */}
      {error && (
        <div className="mt-4 p-3 bg-red-50 border border-red-200 rounded-lg">
          <div className="text-red-700 text-sm">
            <strong>Erreur de compilation :</strong> {error}
          </div>
        </div>
      )}
    </div>
  );
};

export default ReactLivePreview;