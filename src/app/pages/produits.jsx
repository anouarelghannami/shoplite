import Header from '../components/layout/Header'
import FilterComp from '../components/filterCom'
import ProductGrid from '../../features/products/ProductGrid'
import '../../Catalogue.css'


export default function Produits(){
    return (
            <>
      <Header/>

      <div className="catalogue">
        <FilterComp/>

        <main className="contenu">
          <div className="barre">
            <strong>48 produits</strong>
            <select>
              <option>Trier : Prix croissant</option>
              <option>Trier : Prix décroissant</option>
            </select>
          </div>

          <ProductGrid/>
        </main>
      </div>
    </>
    )
}