import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";

function AfficherPaiement() {
    const [searchParams] = useSearchParams();
    const code = searchParams.get("code");
    const mois = searchParams.get("mois");
    const [eleve, setEleve] = useState(null);
    useEffect(() => {
        if (code) {
        axios.get(`http://localhost/backend/get_eleve_payer.php?code_massar=${code}`)
            .then((res) => setEleve(res.data))
            .catch(() => alert("Erreur lors du chargement des données."));
        }
    }, [code]);

    if (!eleve) return <p>Chargement...</p>;

    const total = parseFloat(eleve.prix_mensuel) + parseFloat(eleve.prix_transport || 0);

    return (
        <div className="container mt-5">
        <h4>Détails du paiement</h4>
        <p><strong>Élève :</strong> {eleve.nom} {eleve.prenom}</p>
        <p><strong>Classe :</strong> {eleve.classe}</p>
        <p><strong>Mois :</strong> {mois}</p>
        <p><strong>Prix Mensuel :</strong> {eleve.prix_mensuel} DH</p>
        <p><strong>Prix Transport :</strong> {eleve.prix_transport || 0} DH</p>
        <p><strong>Total :</strong> {total} DH</p>
        </div>
    );
    }

export default AfficherPaiement;
