const zoneScore = document.getElementById("score")
const zoneMessage = document.getElementById("message")
const boutonClic = document.getElementById("clic")
const boutonRejouer = document.getElementById("rejouer")
let score = 0
let clic = 1
let seconde = 0
const boutique = document.getElementById("boutique")
const bonus = [
	{nom: "Meilleur clic", prix: 10, parClic: 1, parSeconde: 0},
	{nom: "Robot clicker", prix: 50, parClic : 0, parSeconde: 1},
	{nom: "Usine de clic", prix: 200, parClic: 0, parSeconde: 10}
]
