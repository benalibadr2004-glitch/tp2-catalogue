const produits = [
  { id: 1, nom: "Clavier", categorie: "Accessoires", prix: 120, stock: 5 },
  { id: 2, nom: "Souris", categorie: "Accessoires", prix: 80, stock: 8 },
  { id: 3, nom: "Écran", categorie: "Informatique", prix: 900, stock: 0 },
  { id: 4, nom: "Casque", categorie: "Accessoires", prix: 240, stock: 3 },
];

produits.forEach(function(produit) {
    console.log(produit.nom + " - " + produit.prix + " MAD");
});

const produitsDisponibles = produits.filter(function(produit) {
    return produit.stock > 0;
});

console.log(produitsDisponibles);

console.log("Nombre de produits disponibles : " + produitsDisponibles.length);

const valeurStock = produits.reduce(function(total, produit) {
    return total + (produit.prix * produit.stock);
}, 0);

console.log("Valeur totale : " + valeurStock + " MAD")



if (produitsDisponibles.length > 0) {

    const produitMoinsCher = produitsDisponibles.reduce(function(moinsCher, produit) {
        if (produit.prix < moinsCher.prix) {
            return produit;
        }
        return moinsCher;
    });

    console.log("Produit : " + produitMoinsCher.nom);
    console.log("Prix : " + produitMoinsCher.prix + " MAD");

} else {
    console.log("Aucun produit disponible");
}
const resumeProduits = produits.map(function(produit) {
    return produit.nom + " - " + produit.prix + " MAD - " + produit.stock + " unités";
});

resumeProduits.forEach(function(ligne) {
    console.log(ligne);
})
function estValide(produit) {
    return (
        Number.isFinite(produit.prix) &&
        Number.isFinite(produit.stock) &&
        produit.prix >= 0 &&
        produit.stock >= 0
    );
}

produits.forEach(function(produit) {
    console.log(produit.nom + " : " + estValide(produit));
})
if (produitsDisponibles.length > 0) {

    const { nom, prix } = produitsDisponibles.reduce(function(moinsCher, produit) {
        return produit.prix < moinsCher.prix ? produit : moinsCher;
    });

    console.log("Nom : " + nom);
    console.log("Prix : " + prix + " MAD");
}