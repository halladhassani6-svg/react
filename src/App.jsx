import { useState } from "react";
import { useEffect } from "react";
import "./App.css"; // L'import du CSS est ici

function App() {
  const [taches, setTaches] = useState([
    { texte: "apprendre", faite: false }, 
    { texte: "faire du sport", faite: false }
  ]);

  const [saisie, setSaisie] = useState("");
  
  function ajouteTache() {
    if (saisie.trim() === "") return;
    setTaches([...taches, { texte: saisie, faite: false }]);
    setSaisie("");
  }

  useEffect(() => {
    const donneesSauvegardees = localStorage.getItem("mes_taches_sauvegardees");
    if (donneesSauvegardees) {
      setTaches(JSON.parse(donneesSauvegardees));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("mes_taches_sauvegardees", JSON.stringify(taches));
  }, [taches]);

  function supprimerTache(positionAEnlever) {
    const tableauFiltre = taches.filter((uneTache, position) => {
      return position !== positionAEnlever;
    });
    setTaches(tableauFiltre);
  }

  function cocherTache(positionACocher) {
    const copieTableau = taches.map((uneTache, position) => {
      if (position === positionACocher) {
        return { ...uneTache, faite: !uneTache.faite };
      }
      return uneTache;
    });
    setTaches(copieTableau);
  }

  const totalTaches = taches.length;
  const tachesTerminees = taches.filter((uneTache) => {
    return uneTache.faite === true;
  }).length;

  return (
    <div className="app-container">
      <h1>ma liste de taches</h1>
      <h2>taches terminés : {tachesTerminees}/{totalTaches}</h2>
      
      <div className="form-tache">
        <input 
          type="text" 
          placeholder="tape une nouvelle tache...." 
          value={saisie} 
          onChange={(evenement) => setSaisie(evenement.target.value)} 
        />
        <button onClick={ajouteTache}>ajouter une tache</button>
      </div>

      <ul>
        {taches.map((uneTache, position) => {
          return (
            <ElementTache
              key={position}
              texte={uneTache.texte}
              faite={uneTache.faite}
              clicSupprimer={() => supprimerTache(position)}
              clicCocher={() => cocherTache(position)}
            />
          );
        })}
      </ul>
    </div>
  );
}

function ElementTache(props) {
  return (
    <li className="ligne-tache" style={{ textDecoration: props.faite ? "line-through" : "none" }}>
      <div className="contenu-gauche">
        <input 
          type="checkbox" 
          checked={props.faite} 
          onChange={props.clicCocher} 
        />
        <span>{props.texte}</span>
      </div>
      <button className="btn-supprimer" onClick={props.clicSupprimer}>supprimer</button>
    </li>
  );
}

export default App;