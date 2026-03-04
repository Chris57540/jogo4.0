let nivel = localStorage.getItem("nivel");
 
let max = 10;
let limite = 3;
 
if(nivel === "facil"){
    max = 10;
    limite = 5;
}
else if(nivel === "medio"){
    max = 50;
    limite = 5;
}
else if(nivel === "dificil"){
    max = 100;
    limite = 7;
}

let numSec = Math.floor(Math.random() * max) + 1;
console.log(numSec);

let acerto = document.getElementById("acerto");
let erro = document.getElementById("erro");
let load = document.getElementById("load");
let gameover = document.getElementById("gameover");
let nomeUser = localStorage.getItem("nomeUser");

let jogoAtivo = true;
let tentativas = 0;

function iniciaJogo(){
    nomeUser = document.getElementById("nomeUser").value;
    console.log(nomeUser);
    let nivelSelecionado = document.getElementById("nivel").value;

    localStorage.setItem("nomeUser", nomeUser);
    localStorage.setItem("nivel", nivelSelecionado);
    window.location.href = "game.html";
}

function start() {

    if (!jogoAtivo) return;

    document.getElementById("batata").innerText = nomeUser + " Aguardando resultado...";
    document.getElementById("cabra").src = "https://media.tenor.com/hNPBGV3XVbsAAAAM/funny-dance.gif";

    load.currentTime = 0;
    load.play();

    setTimeout(verificarResultado, 2000);
}

function verificarResultado() {

    let palpite = parseInt(document.getElementById("chute").value);
    tentativas++;

    if (isNaN(palpite)) {
        document.getElementById("batata").innerText = "Digite um número válido!";
        return;
    }

    if (numSec == palpite) {
        document.getElementById("batata").innerText = nomeUser + " Acertou, impressionante!";
        document.getElementById("cabra").src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCj4VkrT2-SVGAAc5ccSAMUFvbO1m41WW6Eg&s";
        acerto.currentTime = 0;
        acerto.play();
        jogoAtivo = false;
    } 
    if(tentativas >= limite){
        document.getElementById("batata").innerText = nomeUser + " GAME OVER!!"
        document.getElementById("cabra").src = "https://64.media.tumblr.com/3c4a9793ff876e3d9e29b3218a0082de/tumblr_o781gqzdCY1umsmpio1_540.gif"
        gameover.currentTime = 0;
        gameover.play();
        jogoAtivo = false; 
    }
    
    else if(numSec < palpite){
        document.getElementById("batata").innerText = nomeUser + " o número é menor";
      document.getElementById("cabra").src = "https://thumbs.dreamstime.com/b/loser-88065765.jpg";
        erro.currentTime = 0;
        erro.play();
    } 
    else if(numSec > palpite){
        document.getElementById("batata").innerText = "o número é maior";
        document.getElementById("cabra").src = "https://thumbs.dreamstime.com/b/loser-88065765.jpg";
        erro.currentTime = 0;
        erro.play();
    }
    }


function reset() {
    window.location.reload();
}