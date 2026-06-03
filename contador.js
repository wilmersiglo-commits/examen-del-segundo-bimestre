let num=document.getElementById("num")
let aumentar=document.getElementById("aumentar")
let contador=0


aumentar.addEventListener("click",sumar)


function sumar () {

    num.textContent=contador++
    
}
let regresar=document.getElementById("regresar")

regresar.addEventListener("click",atras)


function atras (){
    window.location.href="index.html"
}