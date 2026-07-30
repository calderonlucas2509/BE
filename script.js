
const mensaje = 

"Desde que llegaste a mi vida, aunque todavía no tenga la dicha de verte en persona, has logrado algo maravilloso... iluminar mis días. Tu voz, tu forma de ser y cada momento compartido se han convertido en algo especial para mí. Este girasol representa lo que siento por ti: algo que busca la luz, que crece y que siempre quiere verte sonreír ❤️";


let i=0;


function escribir(){


if(i < mensaje.length){


document.getElementById("texto").innerHTML += mensaje.charAt(i);

i++;

setTimeout(escribir,40);


}


}


escribir();



function mostrarFlor(){


document.getElementById("inicio").style.display="none";


document.getElementById("jardin").style.display="flex";


crearPetalos();


}



let palabras=[

"Amor ❤️",
"Belleza ✨",
"Dulzura 🌸",
"Sonrisa 😊",
"Encanto 💛",
"Única 🌻",
"Ternura ❤️",
"Princesa 👑",
"Magia ✨",
"Cariño 💕",
"Luz 🌟",
"Mi cielo 🌙",
"Hermosa 🌹",
"Especial 💛",
"Maravillosa",
"Admirable",
"Inolvidable",
"Preciosa",
"Valiosa",
"Perfecta",
"Mi alegría",
"Mi inspiración",
"Mi felicidad",
"Mi razón"

];



function crearPetalos(){

let contenedor=document.getElementById("petalos");


for(let x=0;x<24;x++){

let p=document.createElement("div");

p.className="petalo";


let texto=document.createElement("span");

texto.innerHTML=palabras[x];


p.appendChild(texto);



let angulo=x*15;


p.style.transform=
`rotate(${angulo}deg) translateY(-130px)`;


contenedor.appendChild(p);


}

}

