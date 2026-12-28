// 1. Récupérer les éléments HTML

const form = document.getElementById("livreForm");

const titre = document.getElementById("titre");
const auteur = document.getElementById("auteurLivre");
const categorie = document.getElementById("categorieLivre");
const annee = document.getElementById("annee");
const isbn = document.getElementById("isbn");
const disponibilite = document.getElementById("disponibilite");

const recherche = document.getElementById("rechercheLivre");
const tableau = document.getElementById("listeLivresTableau");


// 2. Récupérer les livres enregistrés

let livres = JSON.parse(localStorage.getItem("livres")) || [];

let indexModification = -1;


// 3. Sauvegarder les livres

function sauvegarderLivres() {

    localStorage.setItem("livres", JSON.stringify(livres));

}


// 4. Afficher les livres dans le tableau

function afficherLivres(liste = livres) {

    tableau.innerHTML = "";

    liste.forEach(function(livre) {

        const ligne = document.createElement("tr");

        // Garder l'index du vrai livre
        ligne.dataset.index = livres.indexOf(livre);

        ligne.innerHTML = `
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td>
                <button type="button" class="modifier">Modifier</button>
                <button type="button" class="supprimer">Supprimer</button>
            </td>
        `;

        ligne.children[0].textContent = livre.titre;
        ligne.children[1].textContent = livre.auteur;
        ligne.children[2].textContent = livre.categorie;
        ligne.children[3].textContent = livre.annee;
        ligne.children[4].textContent = livre.isbn;
        ligne.children[5].textContent = livre.disponibilite;

        tableau.appendChild(ligne);

    });

}


// 5. Ajouter ou modifier un livre

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const livre = {

        titre: titre.value,
        auteur: auteur.value,
        categorie: categorie.value,
        annee: annee.value,
        isbn: isbn.value,
        disponibilite: disponibilite.value

    };

    if (indexModification === -1) {

        // Ajouter un nouveau livre
        livres.push(livre);
      
    } else {

        // Modifier un livre existant
        livres[indexModification] = livre;

    }

    sauvegarderLivres();

    afficherLivres();

    form.reset();

    indexModification = -1;

});


// 6. Rechercher un livre

recherche.addEventListener("input", function() {

    const mot = recherche.value.toLowerCase();

    const resultats = livres.filter(function(livre) {

        return livre.titre.toLowerCase().includes(mot);

    });

    afficherLivres(resultats);

});


// 7. Modifier ou supprimer un livre

tableau.addEventListener("click", function(event) {

    const ligne = event.target.closest("tr");

    if (!ligne) {
        return;
    }

    const index = Number(ligne.dataset.index);

    // Modifier un livre

    if (event.target.classList.contains("modifier")) {

        const livre = livres[index];

        titre.value = livre.titre;
        auteur.value = livre.auteur;
        categorie.value = livre.categorie;
        annee.value = livre.annee;
        isbn.value = livre.isbn;
        disponibilite.value = livre.disponibilite;

        indexModification = index;

    }

    // Supprimer un livre

    if (event.target.classList.contains("supprimer")) {
        if (confirm("voulez-vous vraiment supprimer cet adhérent ?"))

        livres.splice(index, 1);

        sauvegarderLivres();

        afficherLivres();

    }

});


// 8. Vider le formulaire

form.addEventListener("reset", function() {

    indexModification = -1;

});


// 9. Afficher les livres au démarrage

afficherLivres();