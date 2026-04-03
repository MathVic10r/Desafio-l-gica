const prompt = require("prompt-sync")();

let nome = prompt("Insira seu nome: ");

let pontosVida = Number(prompt("Insira seus pontos de vida: "));
let pontosDefesa = Number(prompt("Insira seus pontos de defesa: "));
let pontosAtaque = Number(prompt("Insira seus pontos de ataque: "));

let pontomax = pontosVida + pontosAtaque + pontosDefesa;

console.log("Olá", nome);
console.log("Você possui", pontosVida, "pontos de vida");
console.log("Você possui", pontosDefesa, "pontos de defesa");
console.log("Você possui", pontosAtaque, "pontos de ataque");

console.log("Você tem um total de", pontomax, "pontos");

if (pontomax <= 1000) {
  console.log("Seu nível é ferro");
} else if (pontomax <= 2000) {
  console.log("Seu nível é bronze");
} else if (pontomax <= 3000) {
  console.log("Seu nível é prata");
} else if (pontomax <= 4000) {
  console.log("Seu nível é ouro");
} else if (pontomax <= 5000) {
  console.log("Seu nível é diamante");
} else {
  console.log("Você está no nível máximo");
}