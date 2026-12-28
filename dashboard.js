// 1. Récupérer les éléments HTML

const totalLivres = document.getElementById("totalLivres");
const totalAuteurs = document.getElementById("totalAuteurs");
const totalCategories = document.getElementById("totalCategories");
const totalAdherents = document.getElementById("totalAdherents");
const totalEmprunts = document.getElementById("totalEmprunts");
const totalRetards = document.getElementById("totalRetards");


// 2. Récupérer les données enregistrées par les autres pages

function lireDonnees(cle) {

    return JSON.parse(localStorage.getItem(cle)) || [];

}

const livres = lireDonnees("livres");
const auteurs = lireDonnees("auteurs");
const categories = lireDonnees("categories");
const adherents = lireDonnees("adherents");
const emprunts = lireDonnees("emprunts");


// 3. Compter les emprunts en retard
// (statut "En retard", ou "En cours" avec une date de retour dépassée)

function compterRetards() {

    try {

        const maintenant = new Date();

        const aujourdhui = maintenant.getFullYear() + "-" +
            String(maintenant.getMonth() + 1).padStart(2, "0") + "-" +
            String(maintenant.getDate()).padStart(2, "0");

        return emprunts.filter(function(emprunt) {

            return emprunt.statut === "En retard" ||
                (emprunt.statut === "En cours" && emprunt.dateRetour < aujourdhui);

        }).length;

    } catch (erreur) {

        console.error("Erreur lors du calcul des retards :", erreur);

        return 0;

    }

}


// 4. Afficher les statistiques dans les cartes

function afficherStatistiques() {

    totalLivres.textContent = livres.length;
    totalAuteurs.textContent = auteurs.length;
    totalCategories.textContent = categories.length;
    totalAdherents.textContent = adherents.length;
    totalEmprunts.textContent = emprunts.length;
    totalRetards.textContent = compterRetards();

}


// 5. Compter les éléments par groupe (catégorie ou mois)

function compterPar(liste, obtenirGroupe) {

    const resultat = {};

    liste.forEach(function(element) {

        const groupe = obtenirGroupe(element);

        resultat[groupe] = (resultat[groupe] || 0) + 1;

    });

    return resultat;

}


// 6. Dessiner un graphique

const couleurs = ["#c2336f", "#111a44", "#27a58c", "#e5b84c", "#5a6ff0", "#d67c50"];

function dessinerGraphique(id, type, etiquettes, valeurs) {

    // Graphiques ronds : avec légende et sans axes
    const rond = type === "pie" || type === "doughnut";

    new Chart(document.getElementById(id), {

        type: type,

        data: {
            labels: etiquettes,
            datasets: [{
                data: valeurs,

                // Recommencer les couleurs s'il y a plus de 6 éléments
                backgroundColor: type === "line" ? "#c2336f" : etiquettes.map(function(e, i) {
                    return couleurs[i % couleurs.length];
                }),

                borderColor: type === "line" ? "#c2336f" : "#ffffff",

                borderRadius: type === "bar" ? 6 : 0
            }]
        },

        options: {
            maintainAspectRatio: false,
            plugins: {
                legend: { display: rond, position: "bottom" }
            },
            scales: rond ? {} : {
                y: { beginAtZero: true, ticks: { precision: 0 } }
            }
        }

    });

}


// 7. Préparer les cinq graphiques

function afficherGraphiques() {

    // La bibliothèque Chart.js a besoin d'Internet
    if (typeof Chart === "undefined") {
        return;
    }

    const parCategorie = compterPar(livres, function(livre) {
        return livre.categorie;
    });

    dessinerGraphique("graphiqueCategories", "doughnut",
        Object.keys(parCategorie),
        Object.values(parCategorie));

    // Le mois est au début de la date : 2026-12
    const parMois = compterPar(emprunts, function(emprunt) {
        return emprunt.dateEmprunt.slice(0, 7);
    });

    // Les 6 derniers mois, même ceux sans emprunt
    // (on va jusqu'au mois du dernier emprunt s'il est dans le futur)
    let fin = new Date();

    Object.keys(parMois).forEach(function(m) {
        const date = new Date(m + "-01T00:00:00");
        if (date > fin) {
            fin = date;
        }
    });

    const mois = [];

    for (let i = 5; i >= 0; i--) {
        const date = new Date(fin.getFullYear(), fin.getMonth() - i, 1);
        mois.push(date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0"));
    }

    dessinerGraphique("graphiqueEmprunts", "bar",
        mois.map(function(m) {
            return m.split("-").reverse().join("/");
        }),
        mois.map(function(m) {
            return parMois[m] || 0;
        }));


    // Diagramme linéaire : total des emprunts à la fin de chaque mois
    dessinerGraphique("graphiqueEvolution", "line",
        mois.map(function(m) {
            return m.split("-").reverse().join("/");
        }),
        mois.map(function(m) {
            return emprunts.filter(function(emprunt) {
                return emprunt.dateEmprunt.slice(0, 7) <= m;
            }).length;
        }));

    // Diagramme circulaire : disponibilité des livres
    const parDisponibilite = compterPar(livres, function(livre) {
        return livre.disponibilite;
    });

    dessinerGraphique("graphiqueDisponibilite", "pie",
        Object.keys(parDisponibilite),
        Object.values(parDisponibilite));

    // Nuage de points (Scatter) : durée prévue de chaque emprunt
    const points = emprunts.map(function(emprunt) {

        const jours = (new Date(emprunt.dateRetour) - new Date(emprunt.dateEmprunt)) / 86400000;

        return { x: emprunt.id, y: jours };

    });

    new Chart(document.getElementById("graphiqueDurees"), {

        type: "scatter",

        data: {
            datasets: [{ data: points, backgroundColor: "#c2336f", pointRadius: 7 }]
        },

        options: {
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { title: { display: true, text: "Numéro de l'emprunt" }, ticks: { precision: 0 } },
                y: { title: { display: true, text: "Durée (jours)" }, beginAtZero: true }
            }
        }

    });

}


// 8. Afficher au démarrage

afficherStatistiques();
afficherGraphiques();
