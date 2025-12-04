// creo array con numeri che devono essere inseriti
const numberInput = [];

//creo variabile somma e la inizializzo a 0
let sumNumberInput = 0 ;

alert("CICLO FOR")
//faccio inserire i 5 numeri dall'utente e li salvo nell'array
for (let i = 0; i < 5; i++) {
    let numberInputIesimo = NaN ;
    while ( isNaN(numberInputIesimo) ) {
           numberInputIesimo = parseInt(prompt("inserire un numero(cicloFor)"));
           if ( isNaN(numberInputIesimo)){
               alert("Inserire valori di tipo numerico");  
              }
        }      
    numberInput[i] = numberInputIesimo
    sumNumberInput += numberInput[i];//faccio la somma degli elementi dell'array
}

//OUTPUT
console.log("stringa di numeri creata con while:", numberInput, "somma: ", sumNumberInput);
document.getElementById("ciclo-for").innerHTML = 
                   `<p>Array ottenuto con ciclo for: ${numberInput}<br>
                    <strong>Somma:</strong>${sumNumberInput}</p>
                    ` 

const numberInputWhile = [];
let sumNumberInputWhile = 0;
let i = 0;

alert("CICLO WHILE")
while (numberInputWhile.length < 5) {
    let numberInputIesimo = NaN ;
    while ( isNaN(numberInputIesimo) ) {
           numberInputIesimo = parseInt(prompt("inserire un numero(cicloWhile)"));
           if ( isNaN(numberInputIesimo)){
               alert("Inserire valori di tipo numerico");  
              }
        }      
    numberInputWhile[i] = numberInputIesimo;
    sumNumberInputWhile += numberInputWhile[i];
    i++;
}

//OUTPUT
console.log("stringa di numeri creata con while:", numberInputWhile, "somma:", sumNumberInputWhile );
document.getElementById("ciclo-while").innerHTML = 
                   `<p>Array ottenuto con ciclo for: ${numberInputWhile}<br>
                    <strong>Somma:</strong>${sumNumberInputWhile}</p>
                    ` 

