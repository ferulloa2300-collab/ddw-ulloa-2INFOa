//1. Mnesaje de contacto
function mostrarMensaje(){
    alert("Gracias por contactar a Helados Ulloa 🍨. Pronto responderemos tu mensaje 🤳.");
}

//2. resaltar pagina activa del menu
const enlaces= document.querySelectorAll("nava");

enlaces.forEach(enlace=>{
    if(enlace.href===window.location.href){
        enlace.style.backgroundColor ="#ff5d8f";
        enlace.style.color="white";
        enlace.style.padidng="5px 10px";
        enlace.style.borderRadius="5px";
    }
});

function mostrarProducto(sabor){
    alert("Has seleccionado helado de "+sabor+". Elaborado con ingredientes naturales 🍦.");
}

const hora= new Date().getHours();
let saludo= "";

if(hora<12){
    saludo="Buenos dias";
} else if (hora<18){
    saludo="Buenas tardes";
} else{
    saludo= "Buenas noches";
}

console.long(saludo+", Bienvenido a Helados Ulloa 🍨")