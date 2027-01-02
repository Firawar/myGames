const zoneMessage = document.getElementById("message")
const grille = document.getElementById("grille")
const boutonRejouer = document.getElementById("rejouer")
const cases= []
const alignements = []

for (let ligne = 0; ligne < 6; ligne++){
	for (let colonne = 0; colonne < 7; colonne++){
		const depart = ligne * 7 + colonne
		if (colonne <= 3) alignements.push([depart, depart + 1, depart + 2, depart + 3])
		if (ligne <= 2) alignements.push([depart, depart + 7, depart + 14, depart + 21])
		if (ligne <= 2 && colonne <= 3) alignements.push([depart, depart + 8, depart + 16, depart + 24])
		if (ligne <= 2 && colonne >= 3) alignements.push([depart, depart + 6, depart + 12, depart + 18])
	}
}
