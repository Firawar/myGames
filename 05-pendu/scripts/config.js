const boutonRejouer = document.getElementById("rejouer")
const zoneMessage = document.getElementById("message")
const zoneMot = document.getElementById("mot")
const pendu = document.querySelectorAll("#pendu .partie")
const mots = [
  "MAISON", "JARDIN", "VOITURE", "SOLEIL", "MONTAGNE", "RIVIERE", "CHATEAU", "FROMAGE", "CHOCOLAT", "BOUTEILLE",
  "FENETRE", "PORTE", "CHAISE", "TABLE", "ARMOIRE", "MIROIR", "LAMPE", "TAPIS", "RIDEAU", "ESCALIER",
  "CHIEN", "CHAT", "CHEVAL", "LAPIN", "TORTUE", "DAUPHIN", "GIRAFE", "ELEPHANT", "RENARD", "ECUREUIL",
  "POMME", "BANANE", "ORANGE", "FRAISE", "CERISE", "CITRON", "TOMATE", "CAROTTE", "COURGETTE", "CHAMPIGNON",
  "AVION", "BATEAU", "TRAIN", "VELO", "CAMION", "FUSEE", "TRACTEUR", "HELICOPTERE", "MOTO", "AUTOBUS",
  "ECOLE", "CAHIER", "CRAYON", "STYLO", "CARTABLE", "LIVRE", "GOMME", "TROUSSE", "TABLEAU", "BUREAU",
  "NUAGE", "ORAGE", "PLUIE", "NEIGE", "TEMPETE", "BROUILLARD", "ETOILE", "PLANETE", "COMETE", "GALAXIE",
  "GUITARE", "PIANO", "VIOLON", "TROMPETTE", "TAMBOUR", "CHANSON", "MUSIQUE", "DANSE", "THEATRE", "CINEMA",
  "DOCTEUR", "POMPIER", "BOULANGER", "FACTEUR", "PILOTE", "JARDINIER", "PEINTRE", "CUISINIER", "DENTISTE", "ASTRONAUTE",
  "PIRATE", "DRAGON", "CHEVALIER", "SORCIERE", "TRESOR", "BOUSSOLE", "PARAPLUIE", "LUNETTES", "ORDINATEUR", "CLAVIER"
];
const clavier = document.getElementById("clavier")
let lettresUtilisees = ""
let nombre = -1
let erreur = 0
enJeu = true
