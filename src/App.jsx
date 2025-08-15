import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import Accueil from "./components/Accueil";
import Formulaire from "./components/Formulaire";
import FormulaireM from "./components/FormulaireM";
import PaiementsParClasse from "./components/PaiementTableau";
import AfficherPaiement from "./components/Payer";
import Login from "./components/Login";


// Composant de protection des routes
function PrivateRoute({ children }) {
  const isAuthenticated = localStorage.getItem("user"); 
  return isAuthenticated ? children : <Navigate to="/login" />;
}


function App() {
  return (
    <Router>
      <Routes>
        {/* Routes publiques */}
        <Route path="/inscription" element={<Formulaire />} />
        <Route path="/paiement" element={<FormulaireM />} />
        <Route path="/Payer" element={<AfficherPaiement />} />
        <Route path="/Tableau_Paiement" element={<PaiementsParClasse />} />
        

        {/* Route pour login */}
        <Route path="/" element={<Login />} />

        {/* Route protégée (gestion des inscriptions) */}
        <Route path="/Accueil" element={<PrivateRoute><Accueil /></PrivateRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
