let listaDeNumerosSorteados = [];
let limite = 10;
let numeroSecreto = numeroAleatorio();
let tentativas = 1;

function exibirtexto(tag, texto){
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(texto);
        utterance.lang = 'pt-BR'; 
        utterance.rate = 1.2; 
        window.speechSynthesis.speak(utterance); 
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }
}

function exibirMensagemInicial(){
  exibirtexto('h1', 'Jogo do número secreto');
  exibirtexto('p', 'Escolha um número de 1 a 10');
}

exibirMensagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    
    if (chute == numeroSecreto) {
        exibirtexto('h1', 'Você acertou!');
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa';
        let mensagem = `voce acertou o numero secreto com: ${tentativas} ${palavraTentativa}`;
        exibirtexto('p', mensagem);
        document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute > numeroSecreto) {
            exibirtexto('p', 'O número secreto é menor');
        } else {
            exibirtexto('p', 'O número secreto é maior');
        } 
        tentativas++;
        limparCampo();
    }
}

function numeroAleatorio(){
   let numeroEscolhidos = parseInt(Math.random() * limite + 1);
   let quantidadeDenumerosSorteados  = listaDeNumerosSorteados.length;
   if (quantidadeDenumerosSorteados == limite) {
      listaDeNumerosSorteados = [];
   }
   if (listaDeNumerosSorteados.includes(numeroEscolhidos)) {
     return numeroAleatorio();
  } else {
     listaDeNumerosSorteados.push(numeroEscolhidos);
     console.log(listaDeNumerosSorteados);
     return numeroEscolhidos;
  }
}

function limparCampo() {
  let chute = document.querySelector('input');
  chute.value = '';
}

function reiniciarJogo() {
  numeroSecreto = numeroAleatorio();
  limparCampo();
  tentativas = 1;
  exibirMensagemInicial();
  document.getElementById('reiniciar').setAttribute('disabled', 'true');
} 