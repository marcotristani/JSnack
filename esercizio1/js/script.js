// Faccio inserire i dati dall'utente
let number1 = NaN ;
let number2 = NaN ;

let messaggio = ''

while ( isNaN(number1) || isNaN(number2) ) {
    alert("Inserire valori di tipo numerico");
    number1 = parseInt(prompt("Inserire il primo numero")) ;
    number2 = parseInt(prompt("Inserire il secondo numero")) ;
}
//Verifico la condizione se primo numero  è maggiore del secondo
if ( number1 > number2 ){
    messaggio = "Il primo numero è maggiore del secondo";
}else if ( number2 > number1 ) {                                   //Verifico la condizione se secondo numero  è maggiore del primo
    messaggio= "Il secondo numero è maggiore del primo";
}else {                                                            //Valuto il fatto che i due numeri possano essere uguali
    messaggio = "I due numero sono uguali";   
}

//OUTPUT
console.log(messaggio);
document.getElementById("messaggio").innerHTML = 
                   `<h2>Riepilogo input</h2>
                    <p>Primo numero: ${number1}<br>
                    Secondo numero : ${number2}<br>
                    Risultato: <strong>${messaggio}</strong></p>
                    ` 