const tableauQuestion = [
	// Facile
	{ question: "Combien font 5 + 7 ?", reponses: ["11", "12", "13"], bonne: 1, explication: "5 + 7 = 12.", niveau:"FACILE" },
	{ question: "Le Soleil est une étoile.", reponses: ["Vrai", "Faux"], bonne: 0, explication: "C'est l'étoile la plus proche de la Terre.", niveau:"FACILE" },
	{ question: "Quelle est la capitale de l'Espagne ?", reponses: ["Barcelone", "Madrid", "Séville"], bonne: 1, explication: "Madrid est la capitale.", niveau:"FACILE" },
	{ question: "Combien y a-t-il de jours dans une année bissextile ?", reponses: ["365", "366"], bonne: 1, explication: "Le 29 février ajoute un jour.", niveau:"FACILE" },
	{ question: "Quel animal est le plus grand ?", reponses: ["L'éléphant", "La baleine bleue", "La girafe", "Le requin-baleine"], bonne: 1, explication: "La baleine bleue peut dépasser 25 mètres.", niveau:"FACILE" },
	{ question: "Quelle couleur obtient-on en mélangeant du bleu et du jaune en peinture ?", reponses: ["Vert", "Violet", "Orange"], bonne: 0, explication: "Bleu et jaune donnent du vert.", niveau:"FACILE" },
	{ question: "La chauve-souris est un oiseau.", reponses: ["Vrai", "Faux"], bonne: 1, explication: "C'est un mammifère.", niveau:"FACILE" },
	{ question: "Combien de pattes a une araignée ?", reponses: ["6", "8", "10"], bonne: 1, explication: "Les araignées ont 8 pattes.", niveau:"FACILE" },
	{ question: "Quel est le contraire de « généreux » ?", reponses: ["Avare", "Timide", "Joyeux"], bonne: 0, explication: "Une personne avare n'aime pas donner.", niveau:"FACILE" },
	{ question: "Combien de minutes y a-t-il dans 2 heures ?", reponses: ["100", "120", "200"], bonne: 1, explication: "2 × 60 = 120.", niveau:"FACILE" },

	// Moyen
	{ question: "Quel est le plus long fleuve entièrement en France ?", reponses: ["La Seine", "La Loire", "La Garonne", "Le Rhône"], bonne: 1, explication: "La Loire mesure environ 1 000 km.", niveau:"MOYEN" },
	{ question: "En quelle année l'homme a-t-il marché sur la Lune pour la première fois ?", reponses: ["1959", "1969", "1979"], bonne: 1, explication: "C'était la mission Apollo 11.", niveau:"MOYEN" },
	{ question: "Quel est le symbole chimique de l'or ?", reponses: ["Or", "Ag", "Au", "Go"], bonne: 2, explication: "Au vient du latin aurum.", niveau:"MOYEN" },
	{ question: "Qui a écrit « Les Misérables » ?", reponses: ["Émile Zola", "Victor Hugo", "Molière"], bonne: 1, explication: "Le roman est paru en 1862.", niveau:"MOYEN" },
	{ question: "Combien y a-t-il d'os dans le corps d'un adulte ?", reponses: ["106", "206", "306"], bonne: 1, explication: "On en compte généralement 206.", niveau:"MOYEN" },
	{ question: "La Grande Muraille de Chine se voit à l'œil nu depuis la Lune.", reponses: ["Vrai", "Faux"], bonne: 1, explication: "C'est une légende : elle est bien trop étroite.", niveau:"MOYEN" },
	{ question: "Quel pays a la forme d'une botte ?", reponses: ["La Grèce", "L'Italie", "Le Portugal"], bonne: 1, explication: "La botte italienne s'avance dans la Méditerranée.", niveau:"MOYEN" },
	{ question: "Combien font 15 % de 200 ?", reponses: ["15", "25", "30", "35"], bonne: 2, explication: "10 % font 20 et 5 % font 10.", niveau:"MOYEN" },
	{ question: "En JavaScript, quel est le numéro du premier élément d'un tableau ?", reponses: ["0", "1"], bonne: 0, explication: "On compte à partir de 0.", niveau:"MOYEN" },
	{ question: "Quel organe pompe le sang ?", reponses: ["Le foie", "Le poumon", "Le cœur"], bonne: 2, explication: "Le cœur fait circuler le sang.", niveau:"MOYEN" },

	// Difficile
	{ question: "Quelle est la capitale du Canada ?", reponses: ["Toronto", "Montréal", "Ottawa", "Vancouver"], bonne: 2, explication: "Ottawa se trouve en Ontario.", niveau:"DIFFICILE" },
	{ question: "En quelle année est tombé le mur de Berlin ?", reponses: ["1987", "1989", "1991"], bonne: 1, explication: "Il est tombé le 9 novembre 1989.", niveau:"DIFFICILE" },
	{ question: "Quelle est la racine carrée de 196 ?", reponses: ["13", "14", "16"], bonne: 1, explication: "14 × 14 = 196.", niveau:"DIFFICILE" },
	{ question: "Quel est le gaz le plus abondant dans l'air ?", reponses: ["L'oxygène", "L'azote", "Le dioxyde de carbone"], bonne: 1, explication: "L'azote représente environ 78 % de l'air.", niveau:"DIFFICILE" },
	{ question: "Quel est le plus petit pays du monde ?", reponses: ["Monaco", "Le Vatican", "Saint-Marin"], bonne: 1, explication: "Le Vatican fait moins d'un demi-kilomètre carré.", niveau:"DIFFICILE" },
	{ question: "Qui a formulé la théorie de la relativité ?", reponses: ["Newton", "Einstein", "Galilée"], bonne: 1, explication: "Einstein l'a publiée en 1905 puis 1915.", niveau:"DIFFICILE" },
	{ question: "Que vaut 2 à la puissance 10 ?", reponses: ["20", "512", "1 024", "2 048"], bonne: 2, explication: "On multiplie 2 par lui-même 10 fois.", niveau:"DIFFICILE" },
	{ question: "Combien de cœurs a une pieuvre ?", reponses: ["1", "2", "3"], bonne: 2, explication: "Deux servent aux branchies, un au reste du corps.", niveau:"DIFFICILE" },
	{ question: "En JavaScript, que donne typeof [] ?", reponses: ["\"array\"", "\"object\"", "\"list\""], bonne: 1, explication: "Un tableau est un type d'objet.", niveau:"DIFFICILE" },
	{ question: "Quelle est la planète la plus chaude du système solaire ?", reponses: ["Mercure", "Vénus", "Mars", "Jupiter"], bonne: 1, explication: "Son atmosphère épaisse retient la chaleur.", niveau:"DIFFICILE" }
]
