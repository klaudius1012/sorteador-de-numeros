let sorteados = [];
let numero;
let resultado = document.getElementById('resultado');

function sortear(){
    sorteados = [];
let quantidadeMaxima = parseInt(document.getElementById('quantidade').value);
let numeroMinimo = parseInt(document.getElementById('de').value);
let numeroMaximo = parseInt(document.getElementById('ate').value);


if (numeroMinimo > numeroMaximo){
 resultado.innerHTML = `<label class="texto__paragrafo">O Número ${numeroMinimo} é maior que o Número ${numeroMaximo}<br> Verifique os números e tente novamente! </label>`;   
// abaixo habilita o botao
document.getElementById("btn-reiniciar").disabled = false;
document.getElementById("btn-reiniciar").classList.remove("container__botao-desabilitado");
document.getElementById("btn-reiniciar").classList.add("container__botao");
}
 
 //abaixo é o contador que fará sortear entre os numeros minimo e maximo
else {
 for (let i = 0; i < quantidadeMaxima; i++){
numero = obterNumeroAleatorio (numeroMinimo, numeroMaximo);

    while(sorteados.includes(numero)){
    numero = obterNumeroAleatorio (numeroMinimo, numeroMaximo);
    }


sorteados.push(numero);
}

resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados:  ${sorteados}</label>`;

// abaixo habilita o botao Reiniciar 
document.getElementById("btn-reiniciar").disabled = false;
document.getElementById("btn-reiniciar").classList.remove("container__botao-desabilitado");
document.getElementById("btn-reiniciar").classList.add("container__botao");

// abaixo desabilita botao de sortear
document.getElementById("btn-sortear").disabled = true;
document.getElementById("btn-sortear").classList.remove("container__botao");
document.getElementById("btn-sortear").classList.add("container__botao-desabilitado");


}
}  // aqui acaba funcao sortear

function obterNumeroAleatorio(min, max){
return Math.floor(Math.random() * (max - min +1)) + min;

}


function exibirTextoNaTela () {
resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados:  nenhum até agora</label>`;
}


function reiniciar(){
    exibirTextoNaTela(); 
    limparcampo();
    sorteados = [];
    document.getElementById("btn-reiniciar").disabled = true;
    document.getElementById("btn-reiniciar").classList.remove("container__botao");
    document.getElementById("btn-reiniciar").classList.add("container__botao-desabilitado");

    document.getElementById("btn-sortear").disabled = false;
    document.getElementById("btn-sortear").classList.remove("container__botao-desabilitado");
    document.getElementById("btn-sortear").classList.add("container__botao");
}

    function limparcampo (){
document.getElementById('quantidade').value = '';
 
document.getElementById('de').value = '';

document.getElementById('ate').value = '';
}
