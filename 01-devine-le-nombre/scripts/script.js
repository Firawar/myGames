boutonRejouer.addEventListener("click", startGame)
boutonValider.addEventListener("click", jeu)
document.addEventListener("keydown", (event) => {
	if (["e", "E", "+", "-", "."].includes(event.key)) event.preventDefault()
	if (event.key === "Enter" && enJeu) jeu()
	})

function startGame(){
	activerJeu(true)
	proposition.focus()
	afficherMessage("")
	score = 0
	afficherScore()
	addToFind()
	proposition.value = ""
	enJeu = true
}

function activerJeu(actif){
	enJeu = actif
	proposition.disabled = !actif
	boutonValider.disabled = !actif
}

function afficherMessage(message){
	zoneMessage.innerText = message
}

function afficherScore(){
	zoneScore.innerText = score
}

function addToFind(){
	toFind = Math.floor(Math.random() * 100) + 1
}


function jeu(){
	receiveInput()
	if (checkInput()) return
	addScore()
	checkEgal()
}

function receiveInput(){
	use = (proposition.value)
}

function checkInput(){
	if (use === "") return true
	use = Number(use)
	if (!Number.isInteger(use) || use > 100 || use < 1){
		proposition.value = ""
		return true
	}
	return false
}

function addScore(){
	score++
	afficherScore()
}

function checkEgal(){
	use === toFind ? win() : notWin()
}

function win(){
	activerJeu(false)
	afficherMessage(`Félicitations, vous avez gagné en ${score} tentatives !`)
}

function notWin(){
	if (use < toFind) afficherMessage(`C'est plus que ${use}`)
	else afficherMessage(`C'est moins que ${use}`)
	proposition.value = ""
}
