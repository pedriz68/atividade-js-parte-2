const numeros = [10, 20, 30];
console.log(numeros);

numeros.push(40);
console.log(numeros); 

numeros.unshift(5);
console.log(numeros); 

let removido = numeros.pop();
console.log( numeros);
console.log( removido);

console.log( numeros.length);

let lista = [10, 20, 30];
lista.push(40);      
lista.unshift(5);    
lista.pop();         
console.log(lista);   

let vazio = [];
vazio.push(1, 2, 3, 4, 5);
console.log( vazio.length);
vazio.pop();
vazio.pop();
console.log( vazio.length);   

let nomes = [];
nomes.push("Ana", "Bruno", "Carla");
nomes.unshift("Pedro");
nomes.pop();
console.log( nomes);
console.log( nomes.length);


