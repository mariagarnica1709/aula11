let meuVetor = [];

for (let i = 1; i <= 10; i++){
    meuVetor.push(i);
}
console.table(meuVetor);

let existe = meuVetor.includes(11);
if(existe == true){
    console.log(`${existe} existe no vetor`);
}
else{
    console.log(`${existe} não existe no vetor`);
}