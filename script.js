const mensajes = [
    "no importa lo dificil que sea te quiero a ti 💞",
    "Eres lo mejor que me ha pasado ❤️",
    "Cada día pienso en ti ✨",
    "Tu sonrisa ilumina todo 😊",
    "Siempre ocupas un espacio en mi corazón 💖",
    "Eres alguien muy especial para mí 🌹",
    "Contigo todo se siente bonito 💫",
    "No sales de mi mente 😘",
    "Te quiero muchoo ❤️",
    "No necesito nada mas si te tengo a ti  💗",
    "Gracias por existir 💞"
];

let i = 0;

function cambiarMensaje(){

    document.getElementById("frase").innerHTML = mensajes[i];
    i++;

    if(i >= mensajes.length){
        i = 0;
    }
}

function crearCorazon(){

    const corazon = document.createElement("div");
    corazon.innerHTML = "❤️";

    corazon.style.position = "fixed";
    corazon.style.left = Math.random() * window.innerWidth + "px";
    corazon.style.fontSize = (Math.random() * 20 + 20) + "px";
    corazon.style.zIndex = "9999";
    corazon.style.transition = "5s linear";

    const desdeArriba = Math.random() > 0.5;

    if(desdeArriba){
        corazon.style.top = "-50px";
    }else{
        corazon.style.top = "100vh";
    }

    document.body.appendChild(corazon);

    setTimeout(() => {
        if(desdeArriba){
            corazon.style.top = "110vh";
        }else{
            corazon.style.top = "-50px";
        }
    }, 50);

    setTimeout(() => {
        corazon.remove();
    }, 5000);
}

setInterval(crearCorazon, 250);