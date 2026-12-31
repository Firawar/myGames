boutonRejouer.addEventListener("click", () => {
	boutonRejouer.blur()
	startGame()
})

document.addEventListener("keydown", (event) => {
	if (!enJeu || !/^[a-z]$/i.test(event.key)) return
	checkLettre(event.key.toUpperCase())
})

function startGame(){
	zoneMessage.innerText = ""
	enJeu = true
	pendu.forEach(partie => partie.classList.remove("visible"))
	clavier.querySelectorAll("button").forEach(bouton => {
		bouton.disabled = false
		bouton.className = ""
	})
	lettresUtilisees = ""
	nombre++
	if (nombre === mots.length) nombre = 0
	erreur = 0
	afficherMot()
}

function createClavier(){
	for (let lettre = 65; lettre <= 90; lettre++){
		const bouton = document.createElement("button")
		bouton.innerText = String.fromCharCode(lettre)
		bouton.addEventListener("click", () => checkLettre(bouton.innerText))
		clavier.appendChild(bouton)
	}
}

function checkLettre(lettre){
	if (lettresUtilisees.includes(lettre)) return
	lettresUtilisees += lettre
	avancer(lettre)
}

function afficherMot(){
	zoneMot.innerText = mots[nombre]
		.split("")
		.map(lettre => lettresUtilisees.includes(lettre) ? lettre : "_")
		.join(" ")

}

function avancer(lettre){
	clavier.querySelectorAll("button").forEach(bouton => {if (bouton.innerText === lettre) bouton.disabled = true})
	if (mots[nombre].includes(lettre)) isIn(lettre)
	else notIn(lettre)
}

function isIn(lettre){
	clavier.querySelectorAll("button").forEach(bouton => {if (bouton.innerText === lettre) bouton.classList.add("gagne")})
	afficherMot()
	if (mots[nombre].split("").every(lettre => lettresUtilisees.includes(lettre))) end(`Félicitations, vous avez trouvé le mot secret : ${mots[nombre]}`)
}

function notIn(lettre){
	clavier.querySelectorAll("button").forEach(bouton => {if (bouton.innerText === lettre) bouton.classList.add("perdu")})
	pendu[erreur].classList.add("visible")
	erreur++
	if (erreur === pendu.length) {
		afficherMot()
		end(`Perdu, il fallait trouver le mot secret : ${mots[nombre]}`)
	}
}

function end(message){
	enJeu = false
	zoneMessage.innerText = message
	clavier.querySelectorAll("button").forEach(bouton => bouton.disabled = true)
}
