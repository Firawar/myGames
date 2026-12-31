boutonRejouer.addEventListener("click", startGame)

function startGame(){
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
	})
}

function revelerCarte(carte){
	carte.disabled = true
	if (retournes.length === 2) cacherCartes()
	retournes.push(carte)
	carte.textContent = carte.dataset.symbole
}

function cacherCartes(){
	retournes.forEach(carte => {
		carte.textContent = ""
		carte.disabled = false
	})
	retournes = []
}
