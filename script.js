function saudacao() {
    let agora = new Date()
    let hora = agora.getHours()
    let mensagem = "";

    if (hora < 12) {
        mensagem = "Bom dia!"
    }
    else if (hora < 18) {
        mensagem = "Boa tarde!"
    }
    else {
        mensagem = "Boa noite!"
    }
    document.getElementById("saudacao").innerHTML = mensagem;

}
saudacao();

function mostrarData() {
    let data = new Date();
    let dia = data.getDate();
    let mes = data.getMonth() + 1;
    let ano = data.getFullYear();
    document.getElementById("hora").innerHTML = "Dia: " + dia + "/" + mes + "/" + ano;
}
mostrarData();

function mostrarNome() {
    let nome = document.getElementById("nome").value.trim();
    let nomeMaiusculo = nome.toUpperCase();

    document.getElementById("nomeFormatado").innerHTML =
        "Olá, " + nomeMaiusculo;
}

function validarNome() {
    let input = document.getElementById("nome");
    let botao = document.getElementById("enviarBtn");
    let contador = document.getElementById("contador");

    contador.textContent = `${input.value.length} / 15`;
    botao.disabled = input.value.trim().length === 0;
}


function limparNome() {
    document.getElementById("nome").value = "";
    document.getElementById('nomeFormatado').innerHTML = "";
    document.getElementById("enviarBtn").disabled = true;
    document.getElementById("contador").textContent = "0 / 15";
}


function mostrarRelogio(){
    let agora = new Date();
    let horas = String(agora.getHours()).padStart(2, '0');
    let minutos = String(agora.getMinutes()).padStart(2, '0');
    let segundos = String(agora.getSeconds()).padStart(2, '0');
    document.getElementById("relogio").innerHTML = horas + ":" + minutos + ":" + segundos;
}

let intervalId = null;
let relogioPausado = false;

intervalId = setInterval(mostrarRelogio, 1000);
mostrarRelogio();

function pausarRelogio(){
    if (!relogioPausado) {
        clearInterval(intervalId);
        relogioPausado = true;
    }
}
function continuarRelogio(){
    if (relogioPausado) {
        intervalId = setInterval(mostrarRelogio, 1000);
        relogioPausado = false;
    }
}

function sortear() {
    let numero = Math.floor(Math.random() * 100) + 1;
    document.getElementById("numero").innerHTML = numero;
}
function mudarCor() {
    let r = Math.floor(Math.random() * 256);
    let g = Math.floor(Math.random() * 256);
    let b = Math.floor(Math.random() * 256);
    document.body.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
}