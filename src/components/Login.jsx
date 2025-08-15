import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import '../App.css'; // <-- corrigé

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await axios.post("http://localhost/backend/login.php", {
        username,
        password,
      });

      if (res.data.success) {
        localStorage.setItem("user", res.data.username);
        navigate("/Accueil");
      } else {
        setError(res.data.message);
      }
    } catch (err) {
      setError("Erreur serveur");
    }
    localStorage.setItem("user", res.data.username);
    navigate("/Accueil");

    localStorage.removeItem("user");
    navigate("/login");


  };

  return (
  <div className="container">
    <h2>Connexion</h2>
    {error && <div className="alert alert-danger">{error}</div>}
    <form onSubmit={handleLogin}>
      <div className="mb-3">
        <label className="form-label">Nom d'utilisateur</label>
        <input
          type="text"
          className="form-control"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div className="mb-3">
        <label className="form-label">Mot de passe</label>
        <input
          type="password"
          className="form-control"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      <button className="btn btn-primary" type="submit">Se connecter</button>
    </form>
  </div>
);

}

export default Login;
