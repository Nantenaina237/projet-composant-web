// components/HtmlWithScripts.jsx
import { useEffect, useRef } from 'react';

const HtmlWithScripts = ({ htmlContent }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current || !htmlContent) return;

    let isMounted = true;

    const executeHtmlWithScripts = async () => {
      try {
        // 1. Vider le conteneur
        containerRef.current.innerHTML = '';

        // 2. Créer un iframe avec les permissions nécessaires
        const iframe = document.createElement('iframe');
        iframe.style.width = '100%';
        iframe.style.height = '400px'; // Hauteur adaptée pour les boutons
        iframe.style.border = '1px solid #e5e7eb';
        iframe.style.borderRadius = '8px';
        iframe.style.background = 'white';
        iframe.style.minWidth = '600px';
        iframe.style.overflow = 'hidden'; // Désactive le scroll

        // Permissions étendues
        iframe.sandbox = [
          'allow-scripts',
          'allow-same-origin', 
          'allow-forms',
          'allow-popups',
          'allow-downloads',
          'allow-modals'
        ].join(' ');
        
        containerRef.current.appendChild(iframe);

        // 3. Attendre que l'iframe soit prêt
        iframe.onload = () => {
          if (!isMounted) return;

          try {
            const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
            const iframeWindow = iframe.contentWindow;
            
            // 4. Injecter le contenu HTML complet
            iframeDoc.open();
            iframeDoc.write(htmlContent);
            iframeDoc.close();

            console.log('✅ Code HTML injecté');

            // 5. GESTION DES BOUTONS - Attendre que SweetAlert2 soit chargé
            const checkSweetAlert = setInterval(() => {
              if (iframeWindow.Swal) {
                clearInterval(checkSweetAlert);
                console.log('✅ SweetAlert2 chargé');
                
                // S'assurer que les événements sont attachés
                setTimeout(() => {
                  const button = iframeDoc.getElementById('btn-success');
                  if (button) {
                    // Vérifier si l'événement est déjà attaché
                    if (!button.hasAttribute('data-events-attached')) {
                      button.setAttribute('data-events-attached', 'true');
                      
                      // Réattacher l'événement au cas où
                      button.addEventListener('click', function() {
                        iframeWindow.Swal.fire({
                          title: 'Succès !',
                          text: 'Votre action a été réalisée avec succès.',
                          icon: 'success',
                          confirmButtonText: 'OK',
                          timer: 3000,
                          showConfirmButton: false
                        });
                      });
                      
                      console.log('✅ Événement attaché au bouton');
                    }
                  }
                }, 500);
              }
            }, 100);

            // Arrêter la vérification après 5 secondes
            setTimeout(() => clearInterval(checkSweetAlert), 5000);

            // 6. GESTION DES CANVAS (pour Chart.js) - seulement si des canvas existent
            setTimeout(() => {
              if (!isMounted) return;
              
              try {
                const canvases = iframeDoc.querySelectorAll('canvas');
                if (canvases.length > 0) {
                  console.log(`🔄 ${canvases.length} canvas(s) détecté(s)`);
                  
                  canvases.forEach((canvas, index) => {
                    // Redimensionner les canvas pour les graphiques
                    canvas.style.width = '100%';
                    canvas.style.height = '300px';
                    canvas.width = canvas.offsetWidth;
                    canvas.height = 300;
                    
                    console.log(`🔄 Canvas ${index} redimensionné:`, canvas.width, canvas.height);
                  });
                }
              } catch (error) {
                console.error('❌ Erreur redimensionnement canvas:', error);
              }
            }, 1000);

          } catch (error) {
            console.error('❌ Erreur injection HTML:', error);
          }
        };

        // Gestion des erreurs de l'iframe
        iframe.onerror = () => {
          console.error('❌ Erreur de chargement de l\'iframe');
        };

      } catch (error) {
        console.error('❌ Erreur création iframe:', error);
      }
    };

    executeHtmlWithScripts();

    // Cleanup
    return () => {
      isMounted = false;
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [htmlContent]);

  return (
    <div className="html-with-scripts-container">
      <div className="mb-2 text-sm text-gray-500">
     
      </div>
      <div ref={containerRef} />
    </div>
  );
};
export default HtmlWithScripts;