for (let i = 0; i < deck.length; i++) {
  const carte = document.createElement('button');
  carte.classList.add('carte');
  grille.appendChild(carte);
  carte.addEventListener("click", () => revelerCarte(carte))
  cartes.push(carte);
}

startGame()
