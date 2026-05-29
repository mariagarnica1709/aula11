let numeros = [2, 4, 6, 8, 10, 12];
let somaNumeros = 0;
let media;

for (let i = 0; i <= numeros.length; i++){
    somaNumeros += numeros[i];
}

console.log(`A soma dos elementos do vetor é ${somaNumeros}`);
media = somaNumeros/numeros.length;
console.log(`A média dos números do vetor é ${media.toFixed(2)}`);