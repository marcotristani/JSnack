const zucchine = [
    {
    'varieta' : "africana" ,
    'peso' : 10 ,
    'lunghezza' : 15 ,
} ,
{
    'varieta' : "africana" ,
    'peso' : 11 ,
    'lunghezza' : 15 ,
},
{
    'varieta' : "africana" ,
    'peso' : 12 ,
    'lunghezza' : 15 ,
},
{
    'varieta' : "africana" ,
    'peso' : 13 ,
    'lunghezza' : 15 ,
},
 {
    'varieta' : "africana" ,
    'peso' : 14 ,
    'lunghezza' : 15 ,
},
 {
    'varieta' : "africana" ,
    'peso' : 15 ,
    'lunghezza' : 15 ,
},
{
    'varieta' : "africana" ,
    'peso' : 16 ,
    'lunghezza' : 15 ,
},
{
    'varieta' : "africana" ,
    'peso' : 17 ,
    'lunghezza' : 15 ,
},
{
    'varieta' : "africana" ,
    'peso' : 18 ,
    'lunghezza' : 15 ,
},
{
    'varieta' : "africana" ,
    'peso' : 19 ,
    'lunghezza' : 15 ,
},
]
const zucchinefor = [];
for (let index = 1; index <= 10; index++) {
    zucchinefor.push({
        'varieta' : `africana${index}`,
        'peso' : index,
        'lunghezza': index * 2, 
    })
    
}

// let totpeso = 0;
// let listazucchine = '<br>';
// for (let index = 0; index < zucchine.length; index++) {
//     console.log(zucchine[index].peso);
//     totpeso += zucchine[index].peso;
//     for (const singolazucchina in zucchine[index]) {
//      listazucchine += `${zucchine[index][singolazucchina]}<br>`;   
// }
// }
// console.log('peso totale =',totpeso);

let totpeso = 0;
let listazucchine = '<br>';
for (let index = 0; index < zucchinefor.length; index++) {
    console.log(zucchinefor[index].peso);
    totpeso += zucchinefor[index].peso;

    for (const singolazucchina in zucchine[index]) {
     listazucchine += `${zucchinefor[index][singolazucchina]}<br>`;   
}
}
console.log('peso totale =',totpeso);


document.getElementById(
  "zucchine"
).innerHTML = `<strong>Lista zucchine:</strong> ${listazucchine} <hr> peso totale zucchine : ${totpeso} `;


