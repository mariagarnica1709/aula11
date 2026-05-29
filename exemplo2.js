let numeros = [1, 2, 3, 4, 5, 6, 7];
console.table(numeros);

console.log(`O número na posição 3 é o ${numeros[3]}`);
console.log(`A quantidade de elementos no vetor é: ${numeros.length}`);

//includes verifica se existe o elemento no vetor retornando os valores true e false  (booleano).
let existe = numeros.includes(9);
console.log(`O número existe no vetor? ${existe}`);
existe = numeros.includes(1);
console.log(`O número existe no vetor? ${existe}`);

//ordenando os elementos do vetor
numeros.sort();
console.table(numeros);

//invertendo as posições dos itens
numeros.reverse();
console.table(numeros);

numeros[6] = numeros[2] + numeros[5];
console.table(numeros);

numeros[3] += 5;
console.table(numeros);

numeros[0] = 2;
console.table(numeros);