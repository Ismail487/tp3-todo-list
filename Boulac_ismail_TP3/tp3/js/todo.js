// Étape 6 : récupérer le nom transmis par la page de connexion.
const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get('username');
const bienvenue = document.querySelector('#bienvenue');
const formulaire = document.querySelector('#form-tache');
const nouvelleTache = document.querySelector('#nouvelle-tache');
const message = document.querySelector('#message');
const chargement = document.querySelector('#chargement');
const liste = document.querySelector('#liste');
const compteur = document.querySelector('#compteur');
const filtres = document.querySelectorAll('.filtre');
let taches = [];
let filtre = 'toutes';
let minuteur;

// Étape 7 : charger les données JSON.
async function chargerTaches() {
  formulaire.querySelector('button').disabled = true;
  try {
    const reponse = await fetch('data/taches.json');
    if (!reponse.ok) throw new Error('Erreur HTTP');
    taches = await reponse.json();
    afficherTaches();
  } catch (erreur) {
    afficherMessage('Impossible de charger les tâches.', true);
  } finally {
    chargement.hidden = true;
    formulaire.querySelector('button').disabled = false;
  }
}

// Étapes 8, 11 et 12 : affichage, compteur et filtrage.
function afficherTaches() {
  liste.textContent = '';
  const visibles = taches.filter(tache => {
    if (filtre === 'afaire') return !tache.terminee;
    if (filtre === 'terminees') return tache.terminee;
    return true;
  });
  visibles.forEach(tache => {
    const li = document.createElement('li');
    const caseACocher = document.createElement('input');
    const span = document.createElement('span');
    caseACocher.type = 'checkbox';
    caseACocher.checked = tache.terminee;
    caseACocher.dataset.index = taches.indexOf(tache);
    span.textContent = tache.texte;
    li.classList.toggle('terminee', tache.terminee);
    li.append(caseACocher, span);
    liste.append(li);
  });
  const nbTerminees = taches.reduce((total, t) => total + (t.terminee ? 1 : 0), 0);
  compteur.textContent = `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}

function afficherMessage(texte, erreur = false) {
  clearTimeout(minuteur);
  message.textContent = texte;
  message.classList.toggle('erreur', erreur);
  if (!erreur) minuteur = setTimeout(() => { message.textContent = ''; }, 2000);
}

// Étape 9 : ajout et recherche de doublons.
formulaire.addEventListener('submit', e => {
  e.preventDefault();
  if (formulaire.querySelector('button').disabled) return;
  const texte = nouvelleTache.value.trim();
  if (!texte) return;
  const doublon = taches.find(t => t.texte.toUpperCase() === texte.toUpperCase());
  if (doublon) {
    afficherMessage('Cette tâche existe déjà.', true);
    return;
  }
  taches.push({ texte, terminee: false });
  nouvelleTache.value = '';
  afficherTaches();
  afficherMessage('Tâche ajoutée ✔');
});

// Étape 10 : délégation de l'événement change.
liste.addEventListener('change', e => {
  if (e.target.type === 'checkbox') {
    const index = Number(e.target.dataset.index);
    taches[index].terminee = e.target.checked;
    afficherTaches();
  }
});

filtres.forEach(bouton => {
  bouton.addEventListener('click', () => {
    filtre = bouton.dataset.filtre;
    filtres.forEach(b => b.classList.remove('actif'));
    bouton.classList.add('actif');
    afficherTaches();
  });
});

if (!username || !username.trim()) {
  window.location.href = 'login.html';
} else {
  bienvenue.textContent = `Bienvenue, ${username} !`;
  chargerTaches();
}
