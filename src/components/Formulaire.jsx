import React, { useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { eleves } from "../service/Data";

function Formulaire() {
  const [formData, setFormData] = useState({
    code_massar: "",
    nom: "",
    prenom: "",
    classe: "",
    parent_nom: "",
    parent_prenom: "",
    prix_inscription: "",
    prix_mensuel: "",
    date_paiement: "",
    transport: false,
    prix_transport: 0,
    mois: "Septembre",
  });

  const [ajoutFait, setAjoutFait] = useState(false);

  // Quand on change le code Massar (input libre, on essaie de remplir nom/prenom/classe)
  const handleCodeMassarChange = (e) => {
    const val = e.target.value.toUpperCase(); // optionnel: majuscules

    // Chercher élève dans la liste (code_massar exact)
    const eleveTrouve = eleves.find(
      (el) => el.code_massar.toUpperCase() === val
    );

    if (eleveTrouve) {
      setFormData((prev) => ({
        ...prev,
        code_massar: eleveTrouve.code_massar,
        nom: eleveTrouve.nom,
        prenom: eleveTrouve.prenom,
        classe: eleveTrouve.classe,
      }));
    } else {
      // Reset seulement les champs élève si code non trouvé
      setFormData((prev) => ({
        ...prev,
        code_massar: val,
        nom: "",
        prenom: "",
        classe: "",
      }));
    }
  };

  // Gérer tous les autres changements (inputs)
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === "transport") {
      // Si on décoche transport, reset prix_transport à 0
      setFormData((prev) => ({
        ...prev,
        transport: checked,
        prix_transport: checked ? prev.prix_transport : 0,
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost/backend/addClient.php", formData);
      alert("Élève ajouté avec succès !");
      setAjoutFait(true);
    } catch (err) {
      alert("Erreur lors de l'ajout.");
      console.error(err);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow">
        <div className="card-header bg-primary text-white text-center fw-bold">
          Formulaire d’inscription élève
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="row">
              {/* Code Massar (input libre) */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Code Massar</label>
                <input
                  type="text"
                  className="form-control"
                  value={formData.code_massar}
                  onChange={handleCodeMassarChange}
                  placeholder="Rechercher un élève par Code Massar"
                  required
                />
              </div>

              {/* Nom */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Nom</label>
                <input
                  name="nom"
                  className="form-control"
                  value={formData.nom}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Prénom */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Prénom</label>
                <input
                  name="prenom"
                  className="form-control"
                  value={formData.prenom}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Classe */}
              <div className="col-md-6 mb-3">
                <label className="form-label">Classe</label>
                <input
                  name="classe"
                  className="form-control"
                  value={formData.classe}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Prix inscription */}
              <div className="col-md-4 mb-3">
                <label className="form-label">Prix d’inscription (DH)</label>
                <input
                  name="prix_inscription"
                  type="number"
                  className="form-control"
                  value={formData.prix_inscription}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Prix mensuel */}
              <div className="col-md-4 mb-3">
                <label className="form-label">Prix mensuel (DH)</label>
                <input
                  name="prix_mensuel"
                  type="number"
                  className="form-control"
                  value={formData.prix_mensuel}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-md-6 mb-3">
  <label className="form-label">Mois</label>
  <input
    name="mois"
    className="form-control"
    value={formData.mois}
    readOnly
  />
</div>

              {/* Date de paiement */}
              <div className="col-md-4 mb-3">
                <label className="form-label">Date de paiement</label>
                <input
                  name="date_paiement"
                  type="date"
                  className="form-control"
                  value={formData.date_paiement}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Transport */}
              <div className="col-md-4 mb-3">
                <div className="form-check mt-4">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    name="transport"
                    id="transportCheck"
                    checked={formData.transport}
                    onChange={handleChange}
                  />
                  <label
                    className="form-check-label"
                    htmlFor="transportCheck"
                  >
                    Transport
                  </label>
                </div>
              </div>

              {/* Prix transport */}
              <div className="col-md-8 mb-3">
                <label className="form-label">Prix transport (DH)</label>
                <input
                  name="prix_transport"
                  type="number"
                  className="form-control"
                  value={formData.prix_transport}
                  onChange={handleChange}
                  disabled={!formData.transport}
                  required={formData.transport}
                />
              </div>
            </div>

            {/* Boutons */}
            <div className="d-flex justify-content-center gap-3 mt-4">
              <button type="submit" className="btn btn-success">
                Ajouter l’élève
              </button>

              {ajoutFait && (
                <a
                  className="btn btn-primary"
                  href={`http://localhost/backend/exportExcel.php?code_massar=${code_massar}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Imprimer Reçu
                </a>
              )}

              <Link to="/Accueil" className="btn btn-secondary">
                ← Retour
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Formulaire;
