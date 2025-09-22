var boton = document.querySelector("#btn");

function toggleBorde() {
    boton.classList.toggle("sinBorde");
    boton.classList.toggle("conBorde");
}

var number1 = document.querySelector("#number1");
var number2 = document.querySelector("#number2");
var number3 = document.querySelector("#number3");
var btn2 = document.querySelector ("#boton2");
var total = 0;

function descargar(){
var valor1= parseFloat(number1.value) || 0;
var valor2 = parseFloat(number2.value) || 0;
var valor3 = parseFloat(number3.value) || 0;

total = valor1 + valor2 + valor3;

if(total < 10){
    alert("Buena, solo descargaste " + total);
}
else if(total === 10){
    alert("Perfecto mi perro, llevas 10 stikers");

}
else if(total > 10){
    alert("Ojo que llevas mas de 10 stikers pendejo");
}
else{
    alert("Por favor ingrese un numero");
}

}

var password = document.querySelector("#password1");
var password2 = document.querySelector("#password2");
var password3 = document.querySelector("#password3");
var btn3 = document.querySelector("#boton3");
var ingresados = 0;


function verificar(){
    var pass1 = password.value;
    var pass2 = password2.value;
    var pass3 = password3.value;

    var ingresados = pass1 + pass2 + pass3;


    if(ingresados === "911"){
        alert("Password correcto");
    }else if(ingresados === "714"){
        alert("Password correcto");
    }else{
        alert("Password incorrecto");
    }
}