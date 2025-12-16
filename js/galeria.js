
const photos = [
  { src: "../imagenes/foto1.jpeg",  title: "Foto 1",  text: "Este dia estar sentada contigo ahi me dio mucha paz y enserio senti un amor indescriptible para mi." },
  { src: "../imagenes/foto2.jpeg",  title: "Foto 2",  text: "Para mi el ehcho de estar contigo ne mi cumple y acercarme tanto a ti fue el mejor regalo que me han dado en la vida." },
  { src: "../imagenes/foto3.jpeg",  title: "Foto 3",  text: "Me di cuenta que podria pasar toda la vida a tu lado sin aburrirme y que quiero hacerlo." },
  { src: "../imagenes/foto4.jpeg",  title: "Foto 4",  text: "Aún si nos vemos poco tiempo logras alegrarme e iluminarme mi dia con tus besos." },
  { src: "../imagenes/foto5.jpeg",  title: "Foto 5",  text: "No tienes ni idea de lo feliz que me hace estar cerca de ti." },
  { src: "../imagenes/foto6.jpeg",  title: "Foto 6",  text: "Me encanta presentarte y verte con mis gatos, quiero adoptar gatos contigo cuando seamos grandes." },
  { src: "../imagenes/foto7.jpeg",  title: "Foto 7",  text: "Literalmente haria cualquier cosa con tal de pasar tiempo a tu lado, porque todo contigo es mas divertido." },
  { src: "../imagenes/foto8.jpeg",  title: "Foto 8",  text: "Me encanta verte dormir, y me hace sentir feliz acariciarte tu espalda hasta que te relajes." },
  { src: "../imagenes/foto9.jpeg",  title: "Foto 9",  text: "Me encanta que me demuestres amor, porfavor llename de amor como solo tu sabes mi vida." },
  { src: "../imagenes/foto10.jpeg", title: "Foto 10", text: "Amo como no tienes idea ir al cine contigo y pasar tiempo despues a tu lado, te amo a ti simplemente." },
  { src: "../imagenes/foto11.jpeg", title: "Foto 11", text: "Solo quiero besarte a ti por lo que resta de mi vida." },
  { src: "../imagenes/foto12.jpeg", title: "Foto 12", text: "Gracias por la veces que me has acompañado a mi casa, enserio gracias." },
  { src: "../imagenes/foto13.jpeg", title: "Foto 13", text: "Este día no sabes lo feliz que fuí, cuando llegue a mi casa y le conte a xana llor de lo feliz que estaba." },
  { src: "../imagenes/foto14.jpeg", title: "Foto 14", text: "La primera foto que subí, porque me sentia tan feliz que tenía que compartir con el mundo lo enamorada que estaba." },
  { src: "../imagenes/foto15.jpeg", title: "Foto 15", text: "Gracias por hacerme sentir amada, y por darme la confianza de estar asi cerca de ti, nunca fui tan feliz." }
];

let index = 0;


const img = document.getElementById("photo");
const titleEl = document.getElementById("title");
const noteEl = document.getElementById("note");
const counter = document.getElementById("counter");
const btnPrev = document.getElementById("btnPrev");
const btnNext = document.getElementById("btnNext");
const frame = document.getElementById("frame");


const song = document.getElementById("song");
const btnPlay = document.getElementById("btnPlay");
const btnPause = document.getElementById("btnPause");


let typingTimer = null;

function typeText(el, text, speed = 18){
  if(typingTimer) clearInterval(typingTimer);

  el.textContent = "";
  el.classList.add("typing");

  let i = 0;
  typingTimer = setInterval(() => {
    el.textContent += text.charAt(i);
    i++;

    if(i >= text.length){
      clearInterval(typingTimer);
      typingTimer = null;
      el.classList.remove("typing");
    }
  }, speed);
}

function render(){
  const item = photos[index];

  frame.classList.add("changing");


  counter.textContent = `${index + 1} / ${photos.length}`;
  btnPrev.disabled = index === 0;
  btnNext.disabled = index === photos.length - 1;


  titleEl.textContent = item.title;
  typeText(noteEl, item.text, 16);


  setTimeout(() => {
    img.src = item.src;
    img.onload = () => frame.classList.remove("changing");
    img.onerror = () => frame.classList.remove("changing");
  }, 150);
}


btnPrev.addEventListener("click", () => {
  if(index > 0){
    index--;
    render();
  }
});

btnNext.addEventListener("click", () => {
  if(index < photos.length - 1){
    index++;
    render();
  }
});


btnPlay.addEventListener("click", async () => {
  try{ await song.play(); } catch(e){ console.log("Audio bloqueado:", e); }
});
btnPause.addEventListener("click", () => song.pause());

render();
