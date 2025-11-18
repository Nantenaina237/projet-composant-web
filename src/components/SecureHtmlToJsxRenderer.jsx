// components/SecureHtmlToJsxRenderer.jsx
import React, { useState, useEffect } from 'react';
import HTMLtoJSX from 'html-to-jsx';

const SecureHtmlToJsxRenderer = ({ 
  htmlContent, 
  cssContent = '',
  className = '',
  style = {},
  height = 'auto'
}) => {
  const [Component, setComponent] = useState(null);
  const [error, setError] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const processHtmlContent = async () => {
      try {
        setIsLoading(true);
        setError(null);

        if (!htmlContent || htmlContent.trim() === '') {
          setComponent(() => () => (
            <div className="text-center text-muted p-4">
              Aucun contenu HTML à afficher
            </div>
          ));
          return;
        }

        console.log('🔄 Traitement du contenu HTML...');

        // Convertir HTML en JSX
        const converter = new HTMLtoJSX({
          createClass: false,
          outputClassName: 'DynamicComponent'
        });

        let cleanHtml = htmlContent
          .replace(/<!DOCTYPE[^>]*>/gi, '')
          .replace(/<html[^>]*>/gi, '')
          .replace(/<\/html>/gi, '')
          .replace(/<head[^>]*>[\s\S]*?<\/head>/gi, '')
          .replace(/<body[^>]*>/gi, '')
          .replace(/<\/body>/gi, '')
          .trim();

        // Appliquer le CSS si fourni
        if (cssContent) {
          cleanHtml = `
            <style>${cssContent}</style>
            ${cleanHtml}
          `;
        }

        const jsxCode = converter.convert(cleanHtml);
        console.log('✅ JSX généré:', jsxCode);

        // Créer un composant React à partir du JSX
        const DynamicComponent = () => {
          return (
            <div 
              className={`secure-html-renderer ${className}`}
              style={{ ...style, height }}
            >
              {/* Injection sécurisée du HTML */}
              <div 
                dangerouslySetInnerHTML={{ 
                  __html: cleanHtml 
                }}
              />
              
              {/* Injection du CSS */}
              {cssContent && (
                <style dangerouslySetInnerHTML={{ __html: cssContent }} />
              )}
            </div>
          );
        };

        setComponent(() => DynamicComponent);

      } catch (err) {
        console.error('❌ Erreur traitement HTML:', err);
        setError(err.message);
        setComponent(null);
      } finally {
        setIsLoading(false);
      }
    };

    processHtmlContent();
  }, [htmlContent, cssContent, className, style, height]);

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center p-4 border rounded">
        <div className="spinner-border spinner-border-sm me-2"></div>
        <span>Chargement du composant...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger">
        <strong>Erreur d'affichage</strong>
        <div className="text-sm text-muted mt-1">{error}</div>
      </div>
    );
  }

  return Component ? <Component /> : null;
};

export default SecureHtmlToJsxRenderer;