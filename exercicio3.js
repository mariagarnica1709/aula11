let frutas = ["Banana", "Maçã", "Pera", "Uva", "Morango"];
console.log(frutas);

frutas.push("Tangerina");
console.log(frutas);

frutas.unshift("Goiaba");
console.log(frutas);

console.log(`A fruta do índice 5 é: ${frutas[5]}`);

let uva = frutas.indexOf("Uva");
let manga = frutas.indexOf("Manga");

if(uva !== -1){
    console.log(`Uva existe e está na posição ${uva}`);
}
else{
    console.log(`Uva não existe na lista`);
}
if(manga !== -1){
     console.log(`Manga existe e está na posição ${manga}`);
}
else{
     console.log(`Manga não existe na lista`);
}

frutas.splice(4,1);
console.table(frutas);


