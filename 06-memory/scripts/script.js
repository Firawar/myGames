boutonRejouer.addEventListener("click", startGame)

function startGame(){
	zoneMessage.innerText = ""
	score = 0
	zoneScore.innerText = score
	zoneReccord.textContent = meilleur ?? "-"
	retournes = []
	melangerCartes()
}

function melangerCartes(){
	for (let i = 0; i < deck.length; i++){
		const j = Math.floor(Math.random() * (i + 1))
		;[deck[i], deck[j]] = [deck[j], deck[i]]
	}
	attribuerCartes()
}

function attribuerCartes(){
	cartes.forEach((carte, i) => {
		carte.dataset.symbole = deck[i]
		carte.textContent = ""
		carte.disabled = false
		carte.classList.remove("gagne")
	})
}

function revelerCarte(carte){
	carte.disabled = true
	if (retournes.length === 2) cacherCartes()
	retournCarte(carte)
	if (retournes.length === 2) verifierPaires()
}

function cacherCartes(){
	retournes.forEach(carte => {
		carte.textContent = ""
		carte.disabled = false
	})
	retournes = []
}

function retournCarte(carte){
	retournes.push(carte)
	carte.textContent = carte.dataset.symbole
}

function verifierPaires(){
	ajoutScore()
	if (retournes[0].dataset.symbole === retournes[1].dataset.symbole){
		retournes.forEach(carte => carte.classList.add("gagne"))
		retournes = []
	}
	verifierVictoire()
}

function ajoutScore(){
	score++
	zoneScore.innerText = score
}

function verifierVictoire(){
	if (cartes.every(carte => carte.classList.contains("gagne"))){
		zoneMessage.textContent = `Gagné en ${score} coups`
		majMeilleur()
	}
}

function majMeilleur(){
	if (meilleur === null || score < meilleur){
		meilleur = score
		localStorage.setItem("memoryMeilleur", meilleur)
		zoneReccord.textContent = meilleur
	}
}
