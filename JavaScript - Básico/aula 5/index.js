const nome = "Ariel Laureano Rosas";
const idade = 19;
const peso = 55;
const altura = 1.9;
let imc = peso / altura ** 2;
let anoNascimento = 2026 - idade;
console.log(
  `${nome} tem ${idade} anos, pesa ${peso}kg tem ${altura} e seu IMC é de ${imc} e ele nasceu em ${anoNascimento}`,
);
