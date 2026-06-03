let contador=document.getElementById("contador")
let nombre=document.getElementById("nombre")

contador.addEventListener("click",mostrar)
nombre.addEventListener("click",mostrar1)

function mostrar (){

    window.location.href="contador.html"

}

function mostrar1 (){

    window.location.href="nombre.html"

}

