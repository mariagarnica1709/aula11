// Criar 2 arrays, vetorA e vetorB, ambas com 1o elementos numéricos cada. Somar os elementos do vetorA com o vetorB e gerar o vetorC

let vetorA = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let vetorB = [11, 12, 13, 14, 15, 16, 17, 18, 19, 20];
 
let vetorC = []
 
for(let i = 0; i < vetorA.length; i++){
    vetorC.push(vetorA[i] + vetorB[i]);
}
 
console.table({vetorA, vetorB, vetorC});