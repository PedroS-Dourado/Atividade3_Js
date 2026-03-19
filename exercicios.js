// exercício Básicos

// exercício 1 - Verificar Maioridade

let idade = Number(prompt("Digite sua idade:"));

if (idade >= 20) {
    alert("Você é maior de idade.");
} else {
    alert("Você é menor de idade.");
}

// exercício 2 - Verificar se o número é positivo ou negativo 

let numero = Number(prompt("Digite um numero: "));

if (numero > 0) {
    alert("O número é positivo");
} else {
     alert("O número é negativo");
} 
  
// exercício 3 - Aprovação em uma prova

let nota =Number(prompt("Insira uma nota: "));

if (nota >= 60) {
    alert("Você foi aprovado");
} else {
    (nota < 60)
    alert("Você foi reprovado");
}

// exercício 4 - Verificar se um número é positivo , negativo ou zero

let numero2 = Number(prompt("Digite um número: "));

if (numero2 > 0) {
    alert("Esse número é positivo");
} else if (numero < 0) {
    alert("Esse número é negativo");
} else {
    alert("Esse número é zero");
}

// exercício 5 - Classificação de idade

let idadePessoa = Number(prompt("Digite sua idade: "));

if (idadePessoa >= 0 && idadePessoa <= 12) {
    alert("Você é uma criança");
} else if (idadePessoa >= 13 && idadePessoa <= 17) {
    alert("Você é um adolescente");
} else {
    alert("Você é um adulto");
}

// exercício 6 - Verificar se um número é par ou ímpar 

let numero3 = Number(prompt("Digite um número: "));

if (numero3 % 2 === 0) {
    alert("O número é par");
} else {
    alert("O número é ímpar");
}

// exercícios Intermediários 

// exercício 1 - Calculadora Simples

let numero1 = Number(prompt("Digite o primeiro número:"));
let numero4 = Number(prompt("Digite o segundo número:"));
let operacao = prompt("Digite a operação (+, -, * ou /):");

let resultado;

if (operacao === "+") {
    resultado = numero1 + numero4;
} else if (operacao === "-") {
    resultado = numero1 - numero4;
} else if (operacao === "*") {
    resultado = numero1 * numero4;
} else if (operacao === "/") {
    if (numero1 === 0) {
        alert("Erro: não é possível dividir por zero.");
    } else {
        resultado = numero1 / numero4;
        alert("Resultado: " + resultado);
    }
} else {
    alert("Operação inválida.");
}

if (operacao !== "/" && resultado !== undefined) {
    alert("Resultado: " + resultado);
}

// exercício 2 - Maior entre três Números 

let numero5 = Number(prompt("Digite o primeiro número:"));
let numero6 = Number(prompt("Digite o segundo número:"));
let numero7 = Number(prompt("Digite o terceiro número:"));

let maior;

if (numero5 >= numero6 && numero5 >= numero3) {
    maior = numero5;
} else if (numero6 >= numero5 && numero6 >= numero7) {
    maior = numero6;
} else {
    maior = numero7;
}

alert("O maior número é: " + maior);

// exercício 3 - Desconto em Compras

let valorCompra = Number(prompt("Digite o valor da compra:"));

if (valorCompra > 100) {
    let desconto = valorCompra * 0.10;
    let valorFinal = valorCompra - desconto;
    alert("Você recebeu 10% de desconto.\nValor final: R$ " + valorFinal.toFixed(2));
} else {
    alert("Valor da compra sem desconto: R$ " + valorCompra.toFixed(2));
}

// exercício 4 - Sistema de Login simples 

let usuario = prompt("Digite o nome de usuário:");
let senha = prompt("Digite a senha:");

if (usuario === "admin" && senha === "1234") {
    alert("Login bem-sucedido");
} else {
    alert("Acesso negado");
}

// exercícios Nível Avançado

// exercício 1 - Frete de Pedido

let valorComprapedido = Number(prompt("Digite o valor da compra:"));
let frete;

if (valorComprapedido === 100) {
    frete = 0;
} else if (valorComprapedido === 50) {
    frete = 10;
} else {
    frete = 20;
}

alert("O valor do frete é: R$ " + frete.toFixed(2));

// exercício 2 - Acesso por idade e convite

let idadePessoa1 = Number(prompt("Digite sua idade:"));
let temConvite = prompt("Você tem convite? (sim ou não)").toLowerCase();

if (idadePessoa1 >= 18 || temConvite === "sim") {
    alert("Pode entrar");
} else {
    alert("Barrado");
}

// exercício 3 - Conversão de notas para conceitos 

let nota1 = Number(prompt("Digite a nota do aluno (0 a 100):"));
let conceito;

if (nota1 >= 90 && nota <= 100) {
    conceito = "A";
} else if (nota1 >= 80 && nota <= 89) {
    conceito = "B";
} else if (nota1 >= 70 && nota <= 79) {
    conceito = "C";
} else if (nota1 >= 60 && nota <= 69) {
    conceito = "D";
} else if (nota1 >= 0 && nota < 60) {
    conceito = "F";
} else {
    conceito = "Nota inválida";
}

alert("Conceito: " + conceito);

// exercício 4 - Cáculo de IMC

let peso = Number(prompt("Digite seu peso em kg:"));
let altura = Number(prompt("Digite sua altura em metros:"));

let imc = peso / (altura * altura);

if (imc < 18.5) {
    alert("Seu IMC é " + imc.toFixed(2) + " - Abaixo do peso");
} else if (imc < 25) {
    alert("Seu IMC é " + imc.toFixed(2) + " - Normal");
} else if (imc < 30) {
    alert("Seu IMC é " + imc.toFixed(2) + " - Sobrepeso");
} else {
    alert("Seu IMC é " + imc.toFixed(2) + " - Obesidade");
}

// exercício 5 - Verificação de Estoque

let estoque = Number(prompt("Digite a quantidade em estoque:"));

if (estoque > 10) {
    alert("Produto disponível");
} else if (estoque >= 1 && estoque <= 10) {
    alert("Últimas unidades");
} else if (estoque === 0) {
    alert("Esgotado");
} else {
    alert("Estoque inválido");
}