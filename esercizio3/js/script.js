const numberInput = [];
let a = 0;
for (let i = 0; i < 6; i++) {
  let numberInputIesimo = NaN;
  while (isNaN(numberInputIesimo)) {
    numberInputIesimo = parseInt(prompt("inserire un numero"));
    if (isNaN(numberInputIesimo)) {
      alert("Inserire valori di tipo numerico");
    }
  }
  if (numberInputIesimo % 2 !== 0) {
    numberInput[a] = numberInputIesimo;
    a++;
  }
}

let messaggio = numberInput;
if (numberInput.length === 0){
    messaggio = "Array vuoto"
}
console.log(messaggio);
document.getElementById(
  "array"
).innerHTML = `<strong>Array ottenuto:</strong>[ ${messaggio} ] `;
