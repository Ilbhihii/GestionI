import React from "react";
import { Link, useNavigate } from "react-router-dom";

function Accueil() {
  const navigate = useNavigate();


  const handleLogout = () => {
    localStorage.removeItem("user"); // Supprime la session
    navigate("/"); // Redirige vers la page de connexion
  };

  return (
    <div className="containers mt-5 text-center">
      <h2 className="mb-4">Bienvenue dans le système de gestion</h2>

      {/* Boutons de navigation */}
      <div className="d-flex justify-content-center gap-4 mt-4">
        <Link to="/inscription" className="btn btn-outline-primary btn-lg">
          Inscription
        </Link>
        <Link to="/paiement" className="btn btn-outline-success btn-lg">
          Paiement Mensuel
        </Link>
        <Link to="/Tableau_Paiement" className="btn btn-outline-info btn-lg">
          Tableau de Paiement
        </Link>
      </div>

      {/* Bouton de déconnexion */}
      <div className="mt-5">
        <button className="btn btn-danger" onClick={handleLogout}>
          Déconnexion
        </button>
      </div>
    </div>
  );
}

export default Accueil;
