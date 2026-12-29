boutonRejouer.addEventListener("click", startGame)

boutons.forEach((bouton) =>{
	bouton.addEventListener("click", () => jouer(bouton.dataset.choix))
})


function enJeu(actif){
	boutons.forEach((bouton) => bouton.disabled = actif)
}

function startGame(){
	scoreJoueur = 0
	scoreBot = 0
	afficherScores()
	afficherMessage("")
	enJeu(false)
}

function afficherMessage(message){
	zoneMessage.innerText = message
}

function afficherScores(){
	zoneScoreJoueur.innerText = scoreJoueur
	zoneScoreBot.innerText = scoreBot
}

function jouer(choix){
	checVictory(choix, choixBot())
	afficherScores()
	checkScore()
}

function choixBot(){
	return possiblites[Math.floor(Math.random() * 3)]
}

function checVictory(moi, bot){
	const res = (possiblites.indexOf(moi) - possiblites.indexOf(bot) + 3) % 3
	res === 2 ? botVictory(moi, bot) : res === 1 ? joueurVictory(moi, bot) : afficherMessage(`Egalite : vous avez tous les deux choisi ${moi}`)
}

function botVictory(moi, bot){
	scoreBot++
	afficherMessage(`Perdu : ${moi} perd face à ${bot}`)
}

function joueurVictory(moi, bot){
	scoreJoueur++
	afficherMessage(`Gagné : ${moi} bat ${bot}`)
}

function checkScore(){
	if (scoreJoueur === 10) fin("Félications, vous l'emportez")
	else if (scoreBot === 10) fin("Vous avez perdu")
}

function fin(message){
	afficherMessage(`${message} avec un score de ${scoreJoueur} à ${scoreBot}`)
	enJeu(true)
}
