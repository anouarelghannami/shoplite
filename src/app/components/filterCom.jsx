import { useSearchParams } from "react-router-dom";
import './filterCom.css'

export default function FiltersSidebar() {
  const [searchParams, setSearchParams] = useSearchParams();

  function changer(nom, valeur) {
    searchParams.set(nom, valeur);
    searchParams.delete("page"); // rje3 l page 1
    setSearchParams(searchParams);
  }

  function changerCategorie(categorie, coche) {
    if (coche) {
      searchParams.append("cat", categorie);
    } else {
      searchParams.delete("cat", categorie);
    }
    searchParams.delete("page");
    setSearchParams(searchParams);
  }

  function categorie(valeur, texte) {
    return (
      <label style={{ display: "block" }}>
        <input
          type="checkbox"
          checked={searchParams.has("cat", valeur)}
          onChange={(e) => changerCategorie(valeur, e.target.checked)}
        />
        {texte}
      </label>
    );
  }

  return (
    <aside className="filters">
      <h2>Filtres</h2>

      <h3>Catégorie</h3>
      {categorie("maroquinerie", "Maroquinerie")}
      {categorie("ceramique", "Céramique")}
      {categorie("textile", "Textile")}
      {categorie("cosmetiques", "Cosmétiques")}

      <h3>Prix (MAD)</h3>
      <label>
        Min
        <input
          type="number"
          value={searchParams.get("prix_min") || ""}
          onChange={(e) => changer("prix_min", e.target.value)}
        />
      </label>
      <label>
        Max
        <input
          type="number"
          value={searchParams.get("prix_max") || ""}
          onChange={(e) => changer("prix_max", e.target.value)}
        />
      </label>

      <label style={{ display: "block" }}>
        <input
          type="checkbox"
          checked={searchParams.has("stock")}
          onChange={(e) => changerCategorieStock(e.target.checked)}
        />
        En stock uniquement
      </label>

      <button type="button" onClick={() => setSearchParams({})}>
        Réinitialiser
      </button>
    </aside>
  );

  function changerCategorieStock(coche) {
    if (coche) {
      changer("stock", "1");
    } else {
      searchParams.delete("stock");
      searchParams.delete("page");
      setSearchParams(searchParams);
    }
  }

}