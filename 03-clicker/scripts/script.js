boutonRejouer.addEventListener("click", startGame)

boutonClic.addEventListener("click", jouer)

bonus.forEach((b) => {
	const bouton = document.createElement("button")
	b.prixDepart = b.prix
	b.bouton = bouton
	afficherBouton(b, bouton)
	bouton.addEventListener("click", () => achatBonus(b))
	boutique.appendChild(bouton)
})

function startGame(){
	resetValeurs()
	afficherScore()
	afficherMessage("")
	resetBoutons()
}

function resetValeurs(){
	score = 0
	clic = 1
	seconde = 0
}

function resetBoutons(){
	bonus.forEach((b) =>{
		b.prix = b.prixDepart
		afficherBouton(b, b.bouton)
	})
}

function afficherBouton(b){
	b.bouton.innerHTML = `${b.nom}<br>Prix : ${b.prix}`
}

function afficherMessage(message){
	zoneMessage.innerText = message
}

function afficherScore(){
	zoneScore.innerText = score
}

function jouer(){
	score += clic
	afficherScore()
}

function achatBonus(b){
	if (score < b.prix) achatImposible(b)
	else achatPossible(b)
}

function achatImposible(b){
	const manque = b.prix - score
	afficherMessage(`Points insufisants pour l'achat, manque ${manque}`)
}

function achatPossible(b){
	afficherMessage(`Vous avez acheté ${b.nom}`)
	depense(b)
	modification(b)
}

function depense(b){
	score -= b.prix
	afficherScore()
}

function modification(b){
	clic += b.parClic
	seconde += b.parSeconde
	b.prix = Math.ceil(b.prix * 1.5)
	afficherBouton(b)
}

function gainAutomatique(){
	score += seconde
	afficherScore()
}
