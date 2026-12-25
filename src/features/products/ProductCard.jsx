// import { useState } from "react";
// import { Link } from "react-router-dom";
// import Button from "../../app/components/ui/Button";    
// import "./ProductCard.css";


// export default function ProductCard({ product }) {
//   const [favori, setFavori] = useState(false);
//   const etoiles = Math.round(product.note);

//   return (
//     <div className="card">
//       <button className="card-coeur" onClick={() => setFavori(!favori)}>
//         {favori ? "♥" : "♡"}
//       </button>

//       <Link to={`/produits/${product.id}`} className="card-lien">
//         <div className="card-image">Image</div>
//         <div>{product.titre}</div>
//       </Link>

//       <div className="card-note">
//         {"★".repeat(etoiles)}{"☆".repeat(5 - etoiles)}
//         <span> ({product.avis})</span>
//       </div>

//       <div className="card-bas">
//         <strong>{product.prix.toFixed(2).replace(".", ",")} MAD</strong>
//         <Button onClick={() => console.log("ajouter", product.titre)}>Ajouter</Button>
//       </div>
//     </div>
//   );
// }

import Button from '../../app/components/ui/Button'

export default function ProductCard({ product }) {
  return (
    <div className="card">
      <button className="coeur">♡</button>
      <div className="image">Image</div>
      <h4>{product.titre}</h4>
      <p className="etoiles">
        {"★".repeat(product.note)} ({product.avis})
      </p>
      <div className="bas">
        <strong>{product.prix},00 MAD</strong>
        {/* <button className="ajouter">Ajouter</button> */}
        <Button onClick={() =>  window.alert("Ajouter", product.titre)}>
          Ajouter
        </Button>
      </div>
    </div>
  );
}