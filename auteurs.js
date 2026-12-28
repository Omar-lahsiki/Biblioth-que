/* ============================= */
/* 1. Récupérer les éléments HTML */
/* ============================= */

const form = document.getElementById("auteurForm");

const nom = document.getElementById("nomAuteur");
const prenom = document.getElementById("prenomAuteur");
const nationalite = document.getElementById("nationaliteAuteur");
const naissance = document.getElementById("naissanceAuteur");

const recherche = document.getElementById("rechercheAuteur");
const tableau = document.getElementById("listeAuteursTableau");


// 2. Récupérer les auteurs enregistrés

let auteurs = JSON.parse(localStorage.getItem("auteurs")) || [];

let indexModification = -1;


// 3. Sauvegarder les auteurs

function sauvegarderAuteurs() {

    localStorage.setItem("auteurs", JSON.stringify(auteurs));

}


// 4. Afficher les auteurs dans le tableau

function afficherAuteurs(liste = auteurs) {

    tableau.innerHTML = "";

    liste.forEach(function(auteur) {

        const ligne = document.createElement("tr");

        ligne.dataset.index = auteurs.indexOf(auteur);

        ligne.innerHTML = `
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

        ligne.children[0].textContent = auteur.id;
        ligne.children[1].textContent = auteur.nom;
        ligne.children[2].textContent = auteur.prenom;
        ligne.children[3].textContent = auteur.nationalite;
        ligne.children[4].textContent = auteur.naissance;

        tableau.appendChild(ligne);

    });

}


// 5. Ajouter ou modifier un auteur

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Vérifier les champs

    if (
        nom.value.trim() === "" ||
        prenom.value.trim() === "" ||
        nationalite.value.trim() === "" ||
        naissance.value === ""
    ) {

        alert("Veuillez remplir tous les champs !");
        return;

    }

    const auteur = {

        id: indexModification === -1
            ? "A" + String(Date.now()).slice(-6)
            : auteurs[indexModification].id,

        nom: nom.value.trim(),
        prenom: prenom.value.trim(),
        nationalite: nationalite.value.trim(),
        naissance: naissance.value

    };

    if (indexModification === -1) {

        // Ajouter un nouvel auteur

        auteurs.push(auteur);

        alert("Auteur ajouté avec succès !");

    } else {

        // Modifier un auteur existant

        auteurs[indexModification] = auteur;

        alert("Auteur modifié avec succès !");

    }

    sauvegarderAuteurs();

    afficherAuteurs();

    form.reset();

    indexModification = -1;

});


// 6. Rechercher un auteur

recherche.addEventListener("input", function() {

    const mot = recherche.value.toLowerCase();

    const resultats = auteurs.filter(function(auteur) {

        return (
            auteur.nom.toLowerCase().includes(mot) ||
            auteur.prenom.toLowerCase().includes(mot) ||
            auteur.nationalite.toLowerCase().includes(mot)
        );

    });

    afficherAuteurs(resultats);

});


// 7. Modifier ou supprimer un auteur

tableau.addEventListener("click", function(event) {

    const ligne = event.target.closest("tr");

    if (!ligne) {
        return;
    }

    const index = Number(ligne.dataset.index);

    // Modifier un auteur

    if (event.target.classList.contains("modifier")) {

        const auteur = auteurs[index];

        nom.value = auteur.nom;
        prenom.value = auteur.prenom;
        nationalite.value = auteur.nationalite;
        naissance.value = auteur.naissance;

        indexModification = index;

    }

    // Supprimer un auteur

    if (event.target.classList.contains("supprimer")) {

        const confirmation = confirm(
            "Voulez-vous vraiment supprimer cet auteur ?"
        );

        if (confirmation) {

            auteurs.splice(index, 1);

            sauvegarderAuteurs();

            afficherAuteurs();

            alert("Auteur supprimé avec succès !");

        }

    }

});


// 8. Vider le formulaire

form.addEventListener("reset", function() {

    indexModification = -1;

});


// 9. Afficher les auteurs au démarrage

afficherAuteurs();