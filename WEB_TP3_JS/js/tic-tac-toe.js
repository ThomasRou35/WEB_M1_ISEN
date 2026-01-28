'use strict';

let MESSAGES = {
  message1: 'Bienvenue sur notre jeu.',
  message2: 'Vous avez gagné !'
};

const PLAYER1 = "✔";
const PLAYER2 = "✗";

let currentPlayer = PLAYER1;

function updateTimer(start) {
  const now = new Date();
  const diff = Math.floor((now - start) / 1000);
  const minutes = Math.floor(diff / 60);
  const seconds = diff % 60;
  document.getElementById("timer").innerHTML =
    minutes + ":" + (seconds < 10 ? "0" : "") + seconds;
}

function verify() {
  const name1 = document.querySelector('input[name="player1"]').value;
  const name2 = document.querySelector('input[name="player2"]').value;

  if (verifyPlayer(PLAYER1)) {
    alert("Bravo " + name1 + ", vous avez gagné !!");
    addScore(name1);
    resetBoard();
  } else if (verifyPlayer(PLAYER2)) {
    alert("Bravo " + name2 + ", vous avez gagné !!");
    addScore(name2);
    resetBoard();
  } else {
    alert("Aucun gagnant pour le moment.");
  }
}

function verifyPlayer(playerMark) {
  for (let row = 0; row < 3; row++) {
    if (
      document.getElementById("cell" + (row * 3)).innerHTML === playerMark &&
      document.getElementById("cell" + (row * 3 + 1)).innerHTML === playerMark &&
      document.getElementById("cell" + (row * 3 + 2)).innerHTML === playerMark
    ) return true;
  }
  for (let col = 0; col < 3; col++) {
    if (
      document.getElementById("cell" + col).innerHTML === playerMark &&
      document.getElementById("cell" + (col + 3)).innerHTML === playerMark &&
      document.getElementById("cell" + (col + 6)).innerHTML === playerMark
    ) return true;
  }
  if (
    document.getElementById("cell0").innerHTML === playerMark &&
    document.getElementById("cell4").innerHTML === playerMark &&
    document.getElementById("cell8").innerHTML === playerMark
  ) return true;
  if (
    document.getElementById("cell2").innerHTML === playerMark &&
    document.getElementById("cell4").innerHTML === playerMark &&
    document.getElementById("cell6").innerHTML === playerMark
  ) return true;
  return false;
}

function resetBoard() {
  for (let i = 0; i < 9; i++) {
    const cell = document.getElementById("cell" + i);
    cell.innerHTML = "";
    cell.style.color = "black";
  }
  currentPlayer = PLAYER1;
}

function addScore(name) {
  const table = document.getElementById("scores");
  const row = table.insertRow();
  const cellName = row.insertCell(0);
  const cellDate = row.insertCell(1);
  cellName.innerHTML = name;
  cellDate.innerHTML = new Date().toLocaleString();
}

function fill(event) {
  if (event.target.innerHTML === "") {
    event.target.innerHTML = currentPlayer;
    event.target.style.color = currentPlayer === PLAYER1 ? "green" : "red";
    // Alterne le joueur
    currentPlayer = currentPlayer === PLAYER1 ? PLAYER2 : PLAYER1;
  }
}

function main() {
  console.log(MESSAGES.message1);
  alert(MESSAGES.message1);

  for (let i = 0; i < 9; i++) {
    document.getElementById("cell" + i).addEventListener("click", fill);
  }

  document.getElementById("play").addEventListener("click", verify);

  let start = new Date();
  setInterval(function () {
    updateTimer(start);
  }, 1000);
}

main();
