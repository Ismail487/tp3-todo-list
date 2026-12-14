// Étapes 1 à 3 : sélection et validation des champs.
const formulaire = document.querySelector('#formulaire');
const username = document.querySelector('#username');
const password = document.querySelector('#password');
const erreurPassword = document.querySelector('#erreur-password');
const bouton = document.querySelector('#bouton');
const message = document.querySelector('#message');
const MOT_DE_PASSE = 'javascript2026';
const erreurLongueur = 'Le mot de passe doit contenir au moins 8 caractères.';
const longueurValide = password => password.length >= 8;

password.addEventListener('input', () => {
  erreurPassword.textContent = longueurValide(password.value) ? '' : erreurLongueur;
});

function verifierSaisie(username, password) {
  if (!username.trim() || !password.trim()) {
    throw new Error('Veuillez remplir tous les champs.');
  }
  if (!longueurValide(password)) throw new Error(erreurLongueur);
}

// Étape 4 : simulation du serveur (aucune authentification réelle).
function verifierConnexion(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (password === MOT_DE_PASSE) resolve(username);
      else reject(new Error("Nom d'utilisateur ou mot de passe incorrect."));
    }, 1500);
  });
}

// Étape 5 : connexion asynchrone.
formulaire.addEventListener('submit', async e => {
  e.preventDefault();
  if (bouton.disabled) return;
  const nom = username.value.trim();
  const mdp = password.value;
  message.textContent = '';
  try {
    verifierSaisie(nom, mdp);
    bouton.disabled = true;
    bouton.textContent = 'Connexion…';
    await verifierConnexion(nom, mdp);
    window.location.href = `todo.html?username=${encodeURIComponent(nom)}`;
  } catch (erreur) {
    message.textContent = erreur.message;
  } finally {
    bouton.disabled = false;
    bouton.textContent = 'Se connecter';
  }
});
