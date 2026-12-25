// src/app/store.js (suite)
const CLE = "shoplite";

function chargerEtat() {
try {
const brut = localStorage.getItem(CLE);
return brut ? JSON.parse(brut) : undefined; // undefined => états initiaux
} catch {
return undefined; // JSON corrompu
 }
 }

export const store = configureStore({
 reducer: { /* ... */ },
preloadedState: chargerEtat(), // { cart, auth, favorites }
});

let precedent;
store.subscribe(() => {
const { cart, auth, favorites } = store.getState();
const etat = { cart, auth, favorites };
if (etat.cart === precedent?.cart && etat.auth === precedent?.auth
 && etat.favorites === precedent?.favorites) return; // rien à sauvegarder
precedent = etat;
localStorage.setItem(CLE, JSON.stringify(etat));
 });