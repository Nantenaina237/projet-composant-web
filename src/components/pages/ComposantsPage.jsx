// src/pages/ComposantsPage.jsx
import React, { useEffect, useState } from "react";

function ComposantsPage() {
  const [composants, setComposants] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/composants") // Appel de ton API backend
      .then((res) => res.json())
      .then((data) => setComposants(data))
      .catch((err) => console.error("Erreur:", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>📦 Liste des Composants</h1>

      {composants.length === 0 ? (
        <p>Aucun composant trouvé.</p>
      ) : (
        composants.map((comp) => (
          <div
            key={comp.IdComposant}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "20px",
              backgroundColor: "#f9f9f9",
            }}
          >
            <h2>{comp.Titre}</h2>
            <p>
              <strong>Nom :</strong> {comp.Nom} <br />
              <strong>Catégorie :</strong> {comp.Category}
            </p>
            <p>
              <strong>Description :</strong> {comp.Description}
            </p>

            {/* Section codes associés */}
            {comp.codes && comp.codes.length > 0 ? (
              <div>
                <h3>💻 Codes disponibles :</h3>
                {comp.codes.map((code) => (
                  <div
                    key={code.IdCode}
                    style={{
                      background: "#272822",
                      color: "#f8f8f2",
                      padding: "10px",
                      borderRadius: "8px",
                      marginBottom: "10px",
                      fontFamily: "monospace",
                    }}
                  >
                    <p>
                      <strong>Langage :</strong> {code.language}
                    </p>
                    <pre style={{ whiteSpace: "pre-wrap" }}>{code.Code}</pre>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: "#888" }}>Aucun code associé.</p>
            )}

            {/* Section Autres */}
            {comp.autres && comp.autres.length > 0 && (
              <div>
                <h3>🔧 Autres variantes :</h3>
                <ul>
                  {comp.autres.map((autre) => (
                    <li key={autre.IdAutre}>
                      <strong>{autre.Titreautre}</strong> : {autre.Descriptionautre}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default ComposantsPage;
