// components/HtmlWithScripts.jsx
import { useEffect, useRef } from 'react';

const HtmlWithScripts = ({ htmlContent, cssContent, jsContent }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    let isMounted = true;

    const executeHtmlWithScripts = () => {
      try {
        containerRef.current.innerHTML = '';

        const iframe = document.createElement('iframe');
        iframe.style.width = 'auto';        // largeur dynamique
        iframe.style.height = 'auto';       // hauteur dynamique
        iframe.style.border = '1px solid #e5e7eb';
        iframe.style.borderRadius = '8px';
        iframe.style.background = 'white';
        iframe.style.minWidth = '600px';
        iframe.style.overflow = 'hidden';   // supprime les scrollbars

        iframe.sandbox = [
          'allow-scripts',
          'allow-same-origin',
          'allow-forms',
          'allow-popups',
          'allow-downloads',
          'allow-modals'
        ].join(' ');

        containerRef.current.appendChild(iframe);

        iframe.onload = () => {
          if (!isMounted) return;

          const iframeDoc = iframe.contentDocument || iframe.contentWindow.document;
          const iframeWindow = iframe.contentWindow;

          const fullContent = `
            <html>
              <head>
                <style>${cssContent || ''}</style>
              </head>
              <body>
                ${htmlContent || ''}
                <script>
                  ${jsContent || ''}
                <\/script>
              </body>
            </html>
          `;

          iframeDoc.open();
          iframeDoc.write(fullContent);
          iframeDoc.close();

          console.log('✅ HTML + CSS + JS injectés dans l’iframe');

          // ⭐ Ajustement automatique largeur + hauteur en continu
          try {
            const resizeObserver = new iframeWindow.ResizeObserver(() => {
              if (!isMounted) return;
              const height =
                iframeDoc.body.scrollHeight || iframeDoc.documentElement.scrollHeight;
              const width =
                iframeDoc.body.scrollWidth || iframeDoc.documentElement.scrollWidth;

              iframe.style.height = height + 'px';
              iframe.style.width = width + 'px';
            });

            resizeObserver.observe(iframeDoc.body);
          } catch (e) {
            console.warn('ResizeObserver non supporté', e);
          }

          // 🔥 SweetAlert
          const checkSweetAlert = setInterval(() => {
            if (iframeWindow.Swal) {
              clearInterval(checkSweetAlert);

              setTimeout(() => {
                const button = iframeDoc.getElementById('btn-success');
                if (button && !button.hasAttribute('data-events-attached')) {
                  button.setAttribute('data-events-attached', 'true');

                  button.addEventListener('click', () => {
                    iframeWindow.Swal.fire({
                      title: 'Succès !',
                      text: 'Votre action a été réalisée avec succès.',
                      icon: 'success',
                      confirmButtonText: 'OK',
                      timer: 3000,
                      showConfirmButton: false
                    });
                  });
                }
              }, 300);
            }
          }, 100);

          setTimeout(() => clearInterval(checkSweetAlert), 5000);

          // 🔥 Gestion canvas (Chart.js)
          setTimeout(() => {
            if (!isMounted) return;
            const canvases = iframeDoc.querySelectorAll('canvas');
            canvases.forEach(canvas => {
              canvas.style.width = '100%';
              canvas.style.height = '300px';
              canvas.width = canvas.offsetWidth;
              canvas.height = 300;
            });
          }, 800);
        };
      } catch (error) {
        console.error('❌ Erreur injection iframe:', error);
      }
    };

    executeHtmlWithScripts();

    return () => {
      isMounted = false;
      if (containerRef.current) containerRef.current.innerHTML = '';
    };
  }, [htmlContent, cssContent, jsContent]);

  return <div ref={containerRef} />;
};

export default HtmlWithScripts;
