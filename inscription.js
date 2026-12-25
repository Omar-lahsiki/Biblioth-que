const nom = document.getElementById("nom");
const prenom = document.getElementById("prenom");
const email = document.getElementById("email");
const tel = document.getElementById("telephone");
const ad = document.getElementById("adresse");
const mdp = document.getElementById("motDePasse");

const form = document.getElementById("forminscription");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    // Vérifier si les champs sont vides
    if (
        nom.value.trim() === "" ||
        prenom.value.trim() === "" ||
        email.value.trim() === "" ||
        tel.value.trim() === "" ||
        ad.value.trim() === "" ||
        mdp.value.trim() === ""
    ) {
        alert("Veuillez remplir tous les champs !");
    }

    else {

    
        let utilisateurs = JSON.parse(localStorage.getItem("utilisateurs")) || [];

        let existe = utilisateurs.some(function(utilisateur) {
            return utilisateur.email === email.value.trim();
        });

        if (existe) {
            alert("Cet email possède déjà un compte !");
        }

        else {

            // Enregistrer chaque information séparément
            localStorage.setItem("nom", nom.value.trim());
            localStorage.setItem("prenom", prenom.value.trim());
            localStorage.setItem("email", email.value.trim());
            localStorage.setItem("tel", tel.value.trim());
            localStorage.setItem("ad", ad.value.trim());
            localStorage.setItem("mdp", mdp.value);

            // Ajouter le nouvel utilisateur à la liste
            const utilisateur = {
                nom: nom.value.trim(),
                prenom: prenom.value.trim(),
                email: email.value.trim(),
                telephone: tel.value.trim(),
                adresse: ad.value.trim(),
                motDePasse: mdp.value
            };

            utilisateurs.push(utilisateur);

            localStorage.setItem("utilisateurs", JSON.stringify(utilisateurs));

            alert("Inscription réussie !");

            window.location.href = "index.html";
        }
    }
}); 