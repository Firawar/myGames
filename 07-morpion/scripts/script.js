boutonRejouer.addEventListener("click", startGame)

function startGame(){
	zoneMessage.innerText = ""
	zoneDeJeu.forEach(zone => {
		zone.disabled = false
		zone.innerText = ""
		zone.classList.remove("gagne", "perdu")
	})
}

function afficherSymbole(zone){
	zone.innerText = "X"
	zone.disabled = true
	const win = finish("X")
	if (win) finDeJeu(win, "gagne", "Gagné !")
	else if (zoneDeJeu.every(zone => zone.innerText !== "")) finDeJeu(null, null, "Match nul")
	else jouerBot()
}

function jouerBot(){
	const position = trouverCase("O") || trouverCase("X") || trouverCaseBot()
	position.innerText = "O"
	position.disabled = true
	const lose = finish("O")
	if (lose) finDeJeu(lose, "perdu", "Perdu !")
}

function trouverCase(symbole){
	const trio = lignes.map(ligne => ligne.map(i => zoneDeJeu[i])).find(t => t.map(z => z.innerText).join("") === symbole + symbole)
	return trio?.find(z => z.innerText==="")
}

function trouverCaseBot(){
	const libres = zoneDeJeu.filter(z => z.innerText === "")
	return libres[Math.floor(Math.random() * libres.length)]
}

function finish(symbole){
	return lignes.map(ligne => ligne.map(i => zoneDeJeu[i])).find(t => t.map(z => z.innerText).join("") === symbole + symbole + symbole)
}

function finDeJeu(trio, classe, message){
	trio?.forEach(bouton => bouton.classList.add(classe))
	zoneMessage.innerText = message
	zoneDeJeu.forEach(zone => zone.disabled = true)
}
