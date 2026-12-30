const form = document.getElementById("categorieForm");

const nom = document.getElementById("nomCategorie");

const description = document.getElementById("description");

const recherche = document.getElementById("rechercheCategorie");

const tableau = document.getElementById("listeCategoriesTableau");


let categories = JSON.parse(localStorage.getItem("categories")) || [];

let indexModification = -1;


function sauvegarderCategories() {

    localStorage.setItem("categories", JSON.stringify(categories));

}




function afficherCategories(liste = categories) {

    tableau.innerHTML = "";

    liste.forEach(function(categorie) {

        const ligne = document.createElement("tr");

        ligne.dataset.index = categories.indexOf(categorie);

        ligne.innerHTML = `
            <td></td>
            <td></td>
            <td></td>
            <td>
                <button type="button" class="modifier">Modifier</button>
                <button type="button" class="supprimer">Supprimer</button>
            </td>
        `;

        ligne.children[0].textContent = categorie.id;
        ligne.children[1].textContent = categorie.nom;
        ligne.children[2].textContent = categorie.description;

        tableau.appendChild(ligne);

    });

}



form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (nom.value.trim() === "") {

        alert("Veuillez saisir le nom de la catégorie !");

        return;

    }

    const categorie = {

        id: indexModification === -1
            ? "C" + String(Date.now()).slice(-6)
            : categories[indexModification].id,

        nom: nom.value.trim(),

        description: description.value.trim()

    };

    if (indexModification === -1) {

        categories.push(categorie);

        alert("Catégorie ajoutée avec succès !");

    } else {

        categories[indexModification] = categorie;

        alert("Catégorie modifiée avec succès !");

    }

    sauvegarderCategories();

    afficherCategories();

    form.reset();

    indexModification = -1;

});



recherche.addEventListener("input", function() {

    const mot = recherche.value.toLowerCase();

    const resultats = categories.filter(function(categorie) {

        return categorie.nom.toLowerCase().includes(mot) ||
               categorie.description.toLowerCase().includes(mot);

    });

    afficherCategories(resultats);

});




tableau.addEventListener("click", function(event) {

    const ligne = event.target.closest("tr");

    if (!ligne) return;

    const index = Number(ligne.dataset.index);

    if (event.target.classList.contains("modifier")) {

        const categorie = categories[index];

        nom.value = categorie.nom;

        description.value = categorie.description;

        indexModification = index;

    }

    if (event.target.classList.contains("supprimer")) {

        const confirmation = confirm(
            "Voulez-vous vraiment supprimer cette catégorie ?"
        );

        if (confirmation) {

            categories.splice(index, 1);

            sauvegarderCategories();

            afficherCategories();

            alert("Catégorie supprimée avec succès !");

        }

    }

});




form.addEventListener("reset", function() {

    indexModification = -1;

});




afficherCategories();