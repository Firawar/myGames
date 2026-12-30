boutonQuestionSuivante.addEventListener("click", avancer)

boutonRejouer.addEventListener("click", startGame)

function startGame(){
	tableauQuestion.sort(() => Math.random() - 0.5)
	boutonQuestionSuivante.innerText = "Question suivante"
	zoneReponses.innerHTML = ""
	afficherMessage("")
	resetScore()
	afficherQuestion()
}

function afficherCompteur(){
	zoneCompteur.innerHTML=  `Question n° ${progression + 1} sur ${tableauQuestion.length}<br>NIVEAU ${tableauQuestion[progression].niveau}`
}

function afficherMessage(message){
	zoneMessage.innerText = message
}

function afficherScore(){
	zoneScore.innerText = score
}

function afficherQuestion(){
	afficherCompteur()
	boutonQuestionSuivante.disabled = true
	zoneQuestion.innerText = tableauQuestion[progression].question
	afficherReponses()
}

function afficherReponses(){
	tableauQuestion[progression].reponses.forEach((reponse, index) =>{
		const bouton = document.createElement("button")
		bouton.innerText = reponse
		bouton.addEventListener("click", () => checkReponse(bouton, index))
		zoneReponses.appendChild(bouton)
	})
}

function checkReponse(bouton, index){
	boutonQuestionSuivante.disabled = false
	if (index === tableauQuestion[progression].bonne) bonneReponse()
	else mauvaiseReponse(bouton)
	desactiverReponses()
	colorerBonneReponse()
	afficherMessage(tableauQuestion[progression].explication)
}

function bonneReponse(){
	score++
	afficherScore()
}

function mauvaiseReponse(bouton){
	bouton.classList.add("perdu")
}

function desactiverReponses(){
	zoneReponses.querySelectorAll("button").forEach((bouton) => {bouton.disabled = true})
}

function colorerBonneReponse(){
	const tab = zoneReponses.querySelectorAll("button")
	tab[tableauQuestion[progression].bonne].classList.add("gagne")
}

function resetScore(){
	progression = 0
	score = 0
	afficherScore()
}

function avancer(){
	zoneReponses.innerHTML = ""
	zoneMessage.innerText = ""
	progression++
	if (progression + 1 === tableauQuestion.length) boutonQuestionSuivante.innerText = "Fin du jeu"
	if (progression === tableauQuestion.length) finDeJeu()
	else afficherQuestion()
}

function finDeJeu(){
	boutonQuestionSuivante.disabled = true
	zoneQuestion.innerText = ""
	zoneReponses.innerHTML = ""
	afficherMessage(`Jeu fini. Vous avez obtenu un score de ${score} / ${tableauQuestion.length}`)
}
