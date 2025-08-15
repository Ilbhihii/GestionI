import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { eleves } from "../service/Data";

function PaiementsParCodeMassar() {
  const [codeMassar, setCodeMassar] = useState("");
  const [paiements, setPaiements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Charger les paiements pour un élève
  const fetchData = async (massar) => {
    setLoading(true);
    setError(null);
    try {
      const res = await axios.get(
        `http://localhost/backend/get_eleves_by_classe.php?code_massar=${massar}`
      );

      if (Array.isArray(res.data)) {
        setPaiements(res.data);
      } else {
        setPaiements([]);
        setError("Données invalides reçues");
      }
    } catch (err) {
      console.error(err);
      setError("Erreur lors de la récupération des paiements.");
      setPaiements([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (codeMassar.length >= 5) {
      fetchData(codeMassar.toUpperCase());
    } else {
      setPaiements([]);
    }
  }, [codeMassar]);

  const totalGeneral = paiements.reduce((acc, p) => {
    const montant = parseFloat(p.montant_mois) || 0;
    return acc + montant;
  }, 0);

  return (
    <div className="container mt-4">
      <h4>Historique des Paiements par Élève</h4>

      {/* Input de recherche par Code Massar */}
      <div className="mb-3">
        <label htmlFor="input-massar" className="form-label">Code Massar :</label>
        <input
          type="text"
          id="input-massar"
          className="form-control"
          placeholder="Ex: D214171137"
          value={codeMassar}
          onChange={(e) => setCodeMassar(e.target.value)}
        />
      </div>

      {loading && <p>Chargement...</p>}
      {error && <div className="alert alert-danger">{error}</div>}

      {!loading && !error && paiements.length > 0 && (
        <table className="table table-bordered">
          <thead>
            <tr>
              <th>Code Massar</th>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Mois</th>
              <th>Montant</th>
            </tr>
          </thead>
          <tbody>
            {paiements.map((p, idx)  => (
              <tr key={`${p.code_massar}-${p.mois}-${idx}`}>
                <td>{p.code_massar}</td>
                <td>{p.nom}</td>
                <td>{p.prenom}</td>
                <td>{p.mois}</td>
                <td>{p.montant_mois}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan="2" className="text-end fw-bold">Total payé</td>
              <td className="fw-bold">{totalGeneral.toFixed(2)} DH</td>
            </tr>
          </tfoot>
        </table>
      )}

      {!loading && !error && paiements.length === 0 && codeMassar.length >= 5 && (
        <p>Aucun paiement trouvé pour ce Code Massar.</p>
      )}

      {/* Bouton retour */}
      <div className="mt-4">
        <Link to="/Accueil" className="btn btn-secondary">
          ← Retour
        </Link>
      </div>
    </div>
  );
}

export default PaiementsParCodeMassar;
