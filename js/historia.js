// Paginación
const pages = Array.from(document.querySelectorAll(".cardPage"));
const btnPrev = document.getElementById("btnPrev");
const btnNext = document.getElementById("btnNext");
const indicator = document.getElementById("pageIndicator");

let current = 0;

function render(){
  pages.forEach((p, i) => p.classList.toggle("active", i === current));
  indicator.textContent = `${current + 1} / ${pages.length}`;
  btnPrev.disabled = current === 0;
  btnNext.disabled = current === pages.length - 1;
}

btnPrev.addEventListener("click", () => {
  if(current > 0){
    current--;
    render();
  }
});

btnNext.addEventListener("click", () => {
  if(current < pages.length - 1){
    current++;
    render();
  }
});

render();

// Audio
const song = document.getElementById("song");
const btnPlay = document.getElementById("btnPlay");
const btnPause = document.getElementById("btnPause");

btnPlay.addEventListener("click", async () => {
  try{
    await song.play();
  }catch(e){
    console.log("No se pudo reproducir:", e);
  }
});

btnPause.addEventListener("click", () => {
  song.pause();
});
