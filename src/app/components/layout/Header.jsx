import { useState } from "react";
import { Link } from "react-router-dom";
import "./Header.css";

export default function Header({ nbArticles = 0 }) {
  const [recherche, setRecherche] = useState("");

  return (
    <header className="header">
      <Link to="/" className="header-logo">ShopLite</Link>

      <input
        className="header-recherche"
        type="search"
        placeholder="Rechercher un produit..."
        value={recherche}
        onChange={(e) => setRecherche(e.target.value)}
      />

      <nav className="header-liens">
        <Link to="/produits">Catégories</Link>
        <Link to="/login">Connexion</Link>
        <Link to="/panier" className="header-panier">
          {nbArticles > 0 && <span className="header-badge">{nbArticles}</span>}
        </Link>
      </nav>
    </header>
  );
}