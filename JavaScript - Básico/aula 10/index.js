let varA = "A"; //B
let varB = "B"; //C
let varC = "C"; //A

/*
var0 = varA
varA = varB;
varB = varC;
varC = var0
*/

[varA, varB, varC] = [varB, varC, varA]

console.log(varA, varB, varC)