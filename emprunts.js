(function () {

    // 1. Récupérer les éléments HTML
    const form = document.getElementById("empruntForm");

    const livre = document.getElementById("livreEmprunt");
    const adherent = document.getElementById("adherentEmprunt");
    const dateEmprunt = document.getElementById("dateEmprunt");
    const dateRetour = document.getElementById("dateRetour");
    const statut = document.getElementById("statutEmprunt");

    const recherche = document.getElementById("rechercheEmprunt");
    const tableau = document.getElementById("listeEmpruntsTableau");


    // 2. Récupérer les emprunts enregistrés
    let emprunts = JSON.parse(localStorage.getItem("emprunts")) || [];
    let indexModification = -1;


    // 3. Sauvegarder les emprunts
    function sauvegarderEmprunts() {
        localStorage.setItem("emprunts", JSON.stringify(emprunts));
    }


    // Transformer 2026-12-10 en 10/12/2026
    function formaterDate(date) {
        return date.split("-").reverse().join("/");
    }


    // 4. Afficher les emprunts dans le tableau
    function afficherEmprunts(liste = emprunts) {

        tableau.innerHTML = "";

        liste.forEach(function(emprunt) {

            const ligne = document.createElement("tr");

            ligne.dataset.index = emprunts.indexOf(emprunt);

            ligne.innerHTML = `
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td><span class="status"></span></td>
                <td>
                    <button type="button" class="action-btn modifier" data-texte="modifier">Modifier</button>
                    <button type="button" class="action-btn supprimer">Supprimer</button>
                </td>
            `;

            ligne.children[0].textContent = "E" + String(emprunt.id).padStart(3, "0");
            ligne.children[1].textContent = emprunt.livre;
            ligne.children[2].textContent = emprunt.adherent;
            ligne.children[3].textContent = formaterDate(emprunt.dateEmprunt);
            ligne.children[4].textContent = formaterDate(emprunt.dateRetour);

            const badge = ligne.querySelector(".status");
            badge.textContent = emprunt.statut;

            if (emprunt.statut === "En cours") {
                badge.classList.add("warning");
                badge.dataset.texte = "enCours";
            } else if (emprunt.statut === "En retard") {
                badge.classList.add("danger");
                badge.dataset.texte = "enRetard";
            } else {
                badge.dataset.texte = "retourne";
            }

            tableau.appendChild(ligne);
        });
    }


    // 5. Ajouter ou modifier un emprunt
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        if (!livre.value.trim() || !adherent.value.trim()) {
            alert("Veuillez saisir le livre et l'adhérent.");
            return;
        }

        if (dateRetour.value < dateEmprunt.value) {
            alert("La date de retour doit être après la date d'emprunt.");
            return;
        }

        const emprunt = {
            livre: livre.value.trim(),
            adherent: adherent.value.trim(),
            dateEmprunt: dateEmprunt.value,
            dateRetour: dateRetour.value,
            statut: statut.value
        };

        if (indexModification === -1) {

            emprunt.id = emprunts.reduce(function(max, e) {
                return Math.max(max, e.id);
            }, 0) + 1;

            emprunts.push(emprunt);

        } else {

            emprunt.id = emprunts[indexModification].id;
            emprunts[indexModification] = emprunt;
        }

        sauvegarderEmprunts();
        form.reset();
        recherche.value = "";
        afficherEmprunts();
    });


    // 6. Rechercher un emprunt
    recherche.addEventListener("input", function() {

        const mot = recherche.value.toLowerCase();

        const resultats = emprunts.filter(function(emprunt) {
            return (emprunt.livre + " " + emprunt.adherent).toLowerCase().includes(mot);
        });

        afficherEmprunts(resultats);
    });


    // 7. Modifier ou supprimer un emprunt
    tableau.addEventListener("click", function(event) {

        const ligne = event.target.closest("tr");

        if (!ligne) return;

        const index = Number(ligne.dataset.index);

        if (event.target.classList.contains("modifier")) {

            const emprunt = emprunts[index];

            livre.value = emprunt.livre;
            adherent.value = emprunt.adherent;
            dateEmprunt.value = emprunt.dateEmprunt;
            dateRetour.value = emprunt.dateRetour;
            statut.value = emprunt.statut;

            indexModification = index;
        }

        if (event.target.classList.contains("supprimer")) {

            if (!confirm("Voulez-vous vraiment supprimer cet emprunt ?")) return;

            emprunts.splice(index, 1);
            sauvegarderEmprunts();
            form.reset();
            recherche.value = "";
            afficherEmprunts();
        }
    });


    // 8. Vider le formulaire
    form.addEventListener("reset", function() {
        indexModification = -1;
    });


    // 9. Afficher les emprunts au démarrage
    afficherEmprunts();

})();