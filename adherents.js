

const form = document.getElementById("adherentForm");

const nom = document.getElementById("nomAdherent");
const prenom = document.getElementById("prenomAdherent");
const email = document.getElementById("emailAdherent");
const telephone = document.getElementById("telAdherent");
const adresse = document.getElementById("adresseAdherent");

const recherche = document.getElementById("rechercheAdherent");
const tableau = document.getElementById("listeAdherentsTableau");


// 2. Récupérer les adhérents enregistrés

let adherents = JSON.parse(localStorage.getItem("adherents")) || [];

let indexModification = -1;


// 3. Sauvegarder les adhérents

function sauvegarderAdherents() {

    localStorage.setItem("adherents", JSON.stringify(adherents));

}


// 4. Afficher les adhérents dans le tableau

function afficherAdherents(liste = adherents) {

    tableau.innerHTML = "";

    liste.forEach(function(adherent) {

        const ligne = document.createElement("tr");

        // Garder l'index du vrai adhérent
        ligne.dataset.index = adherents.indexOf(adherent);

        ligne.innerHTML = `
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td></td>
            <td>
                <button type="button" class="action-btn modifier">Modifier</button>
                <button type="button" class="action-btn supprimer">Supprimer</button>
            </td>
        `;

        ligne.children[0].textContent = adherent.id;
        ligne.children[1].textContent = adherent.nom;
        ligne.children[2].textContent = adherent.prenom;
        ligne.children[3].textContent = adherent.email;
        ligne.children[4].textContent = adherent.telephone;
        ligne.children[5].textContent = adherent.adresse;

        tableau.appendChild(ligne);

    });

}


// 5. Ajouter ou modifier un adhérent

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const adherent = {

        nom: nom.value.trim(),
        prenom: prenom.value.trim(),
        email: email.value.trim(),
        telephone: telephone.value.trim(),
        adresse: adresse.value.trim()

    };

    if (indexModification === -1) {

        // Ajouter un nouvel adhérent avec un ID unique
        adherent.id = adherents.reduce(function(max, a) {
            return Math.max(max, a.id);
        }, 0) + 1;

        adherents.push(adherent);

    } else {

        // Modifier un adhérent existant en gardant son ID
        adherent.id = adherents[indexModification].id;

        adherents[indexModification] = adherent;

    }

    sauvegarderAdherents();

    afficherAdherents();

    form.reset();

    indexModification = -1;

});


// 6. Rechercher un adhérent

recherche.addEventListener("input", function() {

    const mot = recherche.value.toLowerCase();

    const resultats = adherents.filter(function(adherent) {

        const nomComplet = adherent.nom + " " + adherent.prenom;

        return nomComplet.toLowerCase().includes(mot);

    });

    afficherAdherents(resultats);

});


// 7. Modifier ou supprimer un adhérent

tableau.addEventListener("click", function(event) {

    const ligne = event.target.closest("tr");

    if (!ligne) {
        return;
    }

    const index = Number(ligne.dataset.index);

    // Modifier un adhérent

    if (event.target.classList.contains("modifier")) {

        const adherent = adherents[index];

        nom.value = adherent.nom;
        prenom.value = adherent.prenom;
        email.value = adherent.email;
        telephone.value = adherent.telephone;
        adresse.value = adherent.adresse;

        indexModification = index;

    }

    // Supprimer un adhérent

    if (event.target.classList.contains("supprimer")) {
           if (confirm("voulez-vous vraiment supprimer cet adhérent ?"))
        adherents.splice(index, 1);

        // Annuler une modification en cours, car les index ont changé
        form.reset();

        sauvegarderAdherents();

        afficherAdherents();

    }

});


// 8. Vider le formulaire

form.addEventListener("reset", function() {

    indexModification = -1;

});


// 9. Afficher les adhérents au démarrage

afficherAdherents();