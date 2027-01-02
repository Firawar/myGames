for (let i = 0; i < 42; i++){
	const zone = document.createElement('button')
	grille.appendChild(zone)
	if (i < 35) zone.disabled = true
	cases.push(zone)
	zone.addEventListener("click", () => clic(zone))
}
startGame()
