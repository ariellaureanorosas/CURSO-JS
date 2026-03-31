function* geradora1() {
  //codigo ...
  yield "Valor 1";
  //codigo ...
  yield "Valor 2";
  //codigo ...
  yield "Valor 3";
}

const g1 = geradora1();
// console.log(g1.next().value)
// console.log(g1.next().value)
// console.log(g1.next().value)
// console.log(g1.next())

// for (const valor of g1) {
//     console.log(valor)
// }

function* geradora2() {
  // gerador infinito
  let i = 0;
  while (true) {
    yield i;
    i++;
  }
}

const g2 = geradora2();
// console.log(g2.next().value)
// console.log(g2.next().value)
// console.log(g2.next().value)
// console.log(g2.next().value)
// console.log(g2.next().value)
// console.log(g2.next().value)
// console.log(g2.next().value)

function* geradora3() {
  yield 1;
  yield 2;
  yield 3;
}

function* geradora4() {
  yield* geradora3();
  yield 4;
  yield 5;
  yield 6;
}

const g4 = geradora4();
// for (const valor of g4) {
//   console.log(valor);
// }

function* geradora5(){
    yield function(){console.log('Vim do Y1')}
    return ()=>{console.log('Vim do Return')}
    yield function(){console.log('Vim do Y2')}// não vai ser acionada por conta do return
}

const g5 = geradora5()
const funcao1 = g5.next().value
const funcao2 = g5.next().value
funcao1()
funcao2()