let numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15];

let somaTotal = 0;
let somaPares = 0;
let somaImpares = 0;

for (let i = 0; i < numeros.length; i++) {
    somaTotal += numeros[i];

    if (numeros[i] % 2 === 0) {
        somaPares += numeros[i];
    } else {
        somaImpares += numeros[i];
    }
}

console.table(numeros)

console.log("Soma total:", somaTotal);
console.log("Soma dos pares:", somaPares);
console.log("Soma dos ímpares:", somaImpares);