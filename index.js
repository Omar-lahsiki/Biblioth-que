const nom = document.getElementById("nomUtilisateur");
const mdp = document.getElementById("motDePasse");
const form = document.getElementById("loginForm");
const visiteur = document.getElementById("visiteur");

// Connexion
form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (
        nom.value.trim() === "" ||
        mdp.value.trim() === ""
    ) {
        alert("Veuillez remplir tous les champs !");
        return;
    }

    // 1. Vérifier la connexion administrateur
    if (
        nom.value.trim() === "admin@app.com" &&
        mdp.value === "admin123"
    ) {
        localStorage.setItem("utilisateurConnecte", "Administrateur");
        localStorage.setItem("roleUtilisateur", "admin");

        alert("Bienvenue Administrateur !");
        window.location.href = "dashboard.html";
        return;
    }

    // 2. Vérifier la connexion utilisateur
    let utilisateurs = JSON.parse(localStorage.getItem("utilisateurs")) || [];

    let utilisateurTrouve = utilisateurs.find(function(utilisateur) {
        return utilisateur.nom === nom.value.trim() &&
               utilisateur.motDePasse === mdp.value;
    });

    if (utilisateurTrouve) {

        localStorage.setItem("utilisateurConnecte", utilisateurTrouve.nom);
        localStorage.setItem("roleUtilisateur", "user");

        alert("Connexion réussie !");
        window.location.href = "dashboard.html";

    } else {
        alert("Compte introuvable ! Veuillez vous inscrire.");
        window.location.href = "inscription.html";
    }

});

// 3. Accès sans connexion (visiteur)
if (visiteur) {

    visiteur.addEventListener("click", function() {

        localStorage.setItem("utilisateurConnecte", "Visiteur");
        localStorage.setItem("roleUtilisateur", "visiteur");

        alert("Bienvenue sur BookNest !");
        window.location.href = "dashboard.html";

    });

}