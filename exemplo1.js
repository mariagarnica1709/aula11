let dinos = ["Tiranossauro Rex", "Estegossauro", "Anquilossauro"];
console.log(dinos);
console.table(dinos);
console.log(`o vetor tem ${dinos.length} elementos`); //length mostra a quantidade de elementos no vetor.

//inserindo elementos no final do vetor (push).
dinos.push("Brontossauro");
console.table(dinos);
console.log(`o vetor tem ${dinos.length} elementos`);

//inserindo elementos no início do vetor (unshift).
dinos.unshift("Tricerátops");
console.table(dinos);
console.log(`o vetor tem ${dinos.length} elementos`);

console.log(`O elemento da posição 2 do vetor é: ${dinos[2]}`);

//alterando elementos do vetor com base no índice (posição).
dinos[3] = "Paulossauro";
console.table(dinos);

//removendo o último elemento do vetor.
dinos.pop();
console.table(dinos);

//removendo o primeiro elemento do vetor.
dinos.shift();
console.table(dinos);
console.log(`o vetor tem ${dinos.length} elementos`);

//removendo elementos no meio do vetor.
dinos.splice(1,1);
console.table(dinos);
console.log(`o vetor tem ${dinos.length} elementos`);

dinos.push("Tricerátops", "Estegossauro", "Anquilossauro", "Brontossauro", "Ictiossauro", "Pterodáctilo", "Espinossauro"); 
console.table(dinos);

//procurado o índice (posição) de elementos.
let elementosProcurado = "Paulossauro";
let posicao = dinos.indexOf(elementosProcurado);
console.log(`${elementosProcurado} está no índice ${posicao}`);

elementosProcurado = "Ictiossauro";
posicao = dinos.indexOf(elementosProcurado);
console.log(`${elementosProcurado} está no índice ${posicao}`);

elementosProcurado = "gabssauri";
posicao = dinos.indexOf(elementosProcurado);
console.log(`${elementosProcurado} está no índice ${posicao}`);

if(posicao == -1){
    console.log(`${elementosProcurado} não existe na lista`);
}

