import Produits from './app/pages/produits'
import FetchProduit from './app/pages/fetchproduit'
import { Routes, Route } from 'react-router-dom'

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Produits />} />
        <Route path='/produits/:id' element={<FetchProduit/>}></Route>
        <Route path='*' element={<h1>la page not found</h1>}></Route>
      </Routes>
    </>
  )
}

export default App