// Récupérer le bouton du mode sombre
const boutonTheme = document.getElementById("darkMode");

// Vérifier le thème enregistré
let theme = localStorage.getItem("theme");

// Appliquer le thème enregistré au chargement
if (theme === "dark") {
    document.body.classList.add("dark");
}

// Changer le thème quand on clique sur le bouton
if (boutonTheme) {

    // Afficher le bon texte au chargement
    if (document.body.classList.contains("dark")) {
        boutonTheme.textContent = "☀️ Mode clair";
    }

    boutonTheme.addEventListener("click", function() {

        // Activer ou désactiver le mode sombre
        document.body.classList.toggle("dark");

        // Enregistrer le choix
        if (document.body.classList.contains("dark")) {

            localStorage.setItem("theme", "dark");
            boutonTheme.textContent = "☀️ Mode clair";

        } else {

            localStorage.setItem("theme", "light");
            boutonTheme.textContent = "🌙 Mode sombre";

        }

    });
}