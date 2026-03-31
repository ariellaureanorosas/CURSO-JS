let num1 = 0.7;
let num2 = 0.1;

num1 += num2;
num1 += num2;
num1 += num2;
num1 += num2;
num1 += num2;
num1 += num2;
num1 += num2;
num1 += num2;
num1 += num2;
num1 += num2;
num1 += num2;
num1 += num2;
num1 += num2;

num1 = Number(num1.toFixed(2));
console.log(num1);
console.log(Number.isInteger(num1));

//console.log(num1.toString() + num2)
//num1 = num1.toString()
//console.log(num1.toString(2)) -> Transforma um numero em uma string definitivamente
//console.log(num1.toFixed(2)) -> define a quantidade de numeros depois da virgula
//console.log(Number.isInteger(num1)) -> verifica se o número é inteiro
// console.log(Number.isNaN(temp)) -> verifica se é um número ou não
