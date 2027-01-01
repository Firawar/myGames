for (let i = 0; i < 9; i++){
	const zone = document.createElement('button')
	zone.classList.add("carte")
	grille.appendChild(zone)
	zone.addEventListener("click", () => afficherSymbole(zone))
	zoneDeJeu.push(zone)
}
startGame()
