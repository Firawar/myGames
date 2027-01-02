boutonRejouer.addEventListener("click", startGame)

function startGame(){
	zoneMessage.innerText = ""
	cases.forEach((element, i) =>{
		delete element.dataset.couleur
		element.classList.remove("clignote")
		element.disabled = i < 35
	})
}

function clic(zone){
	poser (zone, "bleu")
	let ligne = finish("bleu")
	if (ligne) return finDeJeu("Gagné !", ligne)
	jeuBot()
	ligne = finish("rouge")
	if (ligne) return finDeJeu("Perdu", ligne)
	if (cases.every(c => c.dataset.couleur)) zoneMessage.innerText = "Egalité"
}

function poser(zone, couleur){
	zone.dataset.couleur = couleur
	zone.disabled = true
	ajoutCase(zone, cases.indexOf(zone) - 7)
}

function ajoutCase(zone, index){
	if (index >= 0) cases[index].disabled = false
}

function jeuBot(){
	const libre = cases.filter(c => !c.disabled)
	const surs = libre.filter(c => !donnerVictoire(c))
	const zone = coupGagnant(libre, "rouge") ?? coupGagnant(libre, "bleu") ?? surs[Math.floor(Math.random() * surs.length)] ?? libre[Math.floor(Math.random() * libre.length)]
	poser(zone, "rouge")
}

function coupGagnant(libre, couleur){
	return libre.find(zone => {
		zone.dataset.couleur = couleur
		const ligne = finish(couleur)
		delete zone.dataset.couleur
		return ligne
	})
}

function donnerVictoire(zone){
	const dessus = cases.indexOf(zone) - 7
	if (dessus < 0) return false
	zone.dataset.couleur = "rouge"
	const danger = coupGagnant([cases[dessus]], "bleu")
	delete zone.dataset.couleur
	return danger
}

function finish(couleur){
	return alignements.find(a => a.every(i => cases[i].dataset.couleur === couleur))
}

function finDeJeu(message, ligne){
	zoneMessage.innerText = message
	cases.forEach(element => element.disabled = true)
	ligne.forEach(i => cases[i].classList.add("clignote"))
}
