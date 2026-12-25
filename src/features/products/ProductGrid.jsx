// import ProductCard from "./ProductCard";
// import "./ProductGrid.css";

// const products = [
//   { id: 1, titre: "Sac en cuir", prix: 249, note: 5, avis: 12 },
//   { id: 2, titre: "Tajine", prix: 120, note: 4, avis: 8 },
//   { id: 3, titre: "Tapis", prix: 800, note: 5, avis: 20 },
//   { id: 4, titre: "Huile d'argan", prix: 90, note: 4, avis: 15 },
//   { id: 5, titre: "Babouches", prix: 180, note: 3, avis: 6 },
//   { id: 6, titre: "Vase", prix: 150, note: 4, avis: 9 },
// ];

// export default function ProductGrid() {
//   return (
//     <div className="grid">
//       {products.map((p) => (
//         <ProductCard key={p.id} product={p} />
//       ))}
//     </div>
//   );
// }

import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ProductCard from "./ProductCard";
import "./ProductGrid.css";

const CATEGORIES = { maroquinerie: 1, ceramique: 2, textile: 3, cosmetiques: 4 };

export default function ProductGrid() {
  const [products, setProducts] = useState([]);
  const [searchParams] = useSearchParams();

  // jib les données men json-server
  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data) => setProducts(data))
      .catch((err) => console.error(err));
  }, []);

  // filtres men l'URL
  const ids = searchParams.getAll("cat").map((c) => CATEGORIES[c]);
  const min = Number(searchParams.get("prix_min")) || 0;
  const max = Number(searchParams.get("prix_max")) || Infinity;
  const enStock = searchParams.has("stock");

  const resultats = products.filter(
    (p) =>
      (ids.length === 0 || ids.includes(p.categoryId)) &&
      p.prix / 100 >= min &&
      p.prix / 100 <= max &&
      (!enStock || p.stock > 0)
  );

  return (
    <div className="grid">
      {resultats.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
} 