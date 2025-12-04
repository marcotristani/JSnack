// Faccio inserire i dati dall'utente
const parola = [];
let messaggio;

for( let i=0; i<2 ; i++){
    parola[i] = prompt("Inserire parola:");
}
//for (let i = 0; i < parola.length && parola.indexOf(parola[(i +1)]) !=== parola.length ; i++){
//       if( parola[i].length > parola[(i+1)].length){
//        const short = parola[(i+1)];
//        const long = parola[i];
//        parola[i] = short;
//        parola[(i+1)] = long;
//        } 
//}

l1 = parola[0].length;
l2 = parola[1].length;
if ( l1 < l2 || l1 === l2 ){
    ordinate = parola;
}else {
    ordinate = parola.toReversed();
}

//OUTPUT
console.log(ordinate);
document.getElementById(
  "ordinate"
).innerHTML = `<strong>Parole in ordine di lunghezza:</strong> ${ordinate}  `;

