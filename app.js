let listaDeNumerosSorteados = [];
let numeroLimite = 10;
let tentativas = 1;
let numeroSecreto = gerarNumeroAleatorio();

mensagemInicial();
console.log (numeroSecreto);
idAtivar ('chutar');

function gerarNumeroAleatorio(){
    let numeroGerado = parseInt(Math.random() *numeroLimite +1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if (quantidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = [];
    }

    if (listaDeNumerosSorteados.includes(numeroGerado)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroGerado);
        console.log (listaDeNumerosSorteados);
        return numeroGerado;
    }
}

function verificarChute (){
    let chute = document.querySelector('input').value;

    if (chute == numeroSecreto){
        texto ('h1', 'Acertou!!!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagemTentativas = `Você acertou o número secreto com ${tentativas} ${palavraTentativa}.`
        texto ('p', mensagemTentativas);
        idRemover ('chutar');
        idAtivar ('reiniciar');
    } else {
        if (chute > numeroSecreto) {
            mensagemErro();
            texto ('p', 'O número secreto é menor.');
        } else {
            mensagemErro();
            texto ('p', 'O número secreto é maior.');
        }
        tentativas++
        limparCampo();
    }
}

function limparCampo(){
    chute = document.querySelector('input');
    chute.value = '';
}

function idRemover (id){
    document.getElementById (id).setAttribute('disabled', true);
}

function idAtivar(id){
    document.getElementById (id).removeAttribute('disabled');
}

function texto (tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
}

function mensagemInicial (){
    texto ('h1', 'Jogo do número secreto.');
    texto ('p', `Escolha um número entre 1 e ${numeroLimite}.`);
}

function mensagemErro (){
    texto ('h1', 'Errou! Tente novamente.');
}

function reiniciarJogo (){
    mensagemInicial();
    tentativas = 1;
    numeroSecreto = gerarNumeroAleatorio();
    console.log (numeroSecreto);
    idAtivar ('chutar');
    limparCampo();
    idRemover ('reiniciar');
}