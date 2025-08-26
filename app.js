// const numeros = document.querySelectorAll('.btn-dark');
// const basicas = document.querySelectorAll('.btn-warning');
// const simbolos = document.querySelectorAll('.btn-secondary');
// const borrar = document.getElementById("backSpace");
// const resetear = document.getElementById('reset');
// const inSuperior = document.getElementById("superior");
// const inInferior = document.getElementById("inferior");


// const mostrarNumeros = () => {
//     let aux;
//     numeros.forEach(boton => {
//         boton.addEventListener('click', (e) => {            
//             const cant = e.target.dataset.num;            
//             inInferior.value += cant;
//             inSuperior.value += cant;
//         })
//     });

//     basicas.forEach(btn => {
//         btn.addEventListener('click', (e) => {
//             const b = e.target.dataset.char;
//             inInferior.value = b;            

//             if (b == undefined) {
//                 inInferior.value = "chupelo";
//             }
//         })
//     });       

//     resetear.addEventListener('click', () => {
//         inInferior.value = ' ';
//         inSuperior.value = ' ';
//     })

//     function sumar(a, b) {
//         return a + b;
//     }
// }



// mostrarNumeros();

const numeros = document.querySelectorAll(".btn-dark");
const basicas = document.querySelectorAll(".btn-warning");
const borrar = document.getElementById("backSpace");
const resetear = document.getElementById("reset");
const inSuperior = document.getElementById("superior");
const inInferior = document.getElementById("inferior");

let primerNumero = "";
let segundoNumero = "";
let operador = "";
let resultado = "";


numeros.forEach((boton) => {
  boton.addEventListener("click", (e) => {
    const num = e.target.dataset.num;
    if (num !== undefined) {
      inInferior.value += num;
    }
  });
});

basicas.forEach((boton) => {
  boton.addEventListener("click", (e) => {
    const op = e.target.dataset.char;

    if (op !== undefined) {
      operador = op;
      primerNumero = inInferior.value;
      inSuperior.value = primerNumero + " " + operador;
      inInferior.value = "";
    }
  });
});

document.querySelector(".igual").addEventListener("click", () => {
  segundoNumero = inInferior.value;

  let a = parseFloat(primerNumero);
  let b = parseFloat(segundoNumero);

  if (operador === "+") {
    resultado = a + b;
  } else if (operador === "-") {
    resultado = a - b;
  } else if (operador === "x") {
    resultado = a * b;
  } else if (operador === "÷") {
    if (b === 0) {
      resultado = "Error";
    } else {
      resultado = a / b;
    }
  } else {
    resultado = "Operador inválido"; 
  }

  inSuperior.value = primerNumero + " " + operador + " " + segundoNumero + " =";
  inInferior.value = resultado;
});


resetear.addEventListener("click", () => {
  primerNumero = "";
  segundoNumero = "";
  operador = "";
  resultado = "";
  inSuperior.value = "";
  inInferior.value = "";
});


borrar.addEventListener("click", () => {
  inInferior.value = inInferior.value.slice(0, -1);
});
