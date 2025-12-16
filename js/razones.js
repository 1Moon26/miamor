const grid = document.getElementById("grid");
const btnNext = document.getElementById("btnNext");
const btnMenu = document.getElementById("btnMenu");


const rounds = [
  [
    "Porque me haces reír ",
    "Porque me entiendes",
    "Porque me cuidas",
    "Porque confío en ti",
    "Porque me traes una paz inmensa",
    "Porque contigo me siento yo"
  ],
  [
    "Porque te admiro muchisimo",
    "Porque eres cariñoso",
    "Porque me apoyas",
    "Porque me encantan tus ojos",
    "Porque me motivas",
    "Porque haces todo más bonito"
  ],
  [
    "Porque te elijo cada día",
    "Porque eres mi compañia favorita",
    "Porque contigo todo parece mas facil",
    "Porque me llenas de amor",
    "Porque me haces feliz",
    "Porque eres todo lo que quiero"
  ],
  [
    "Porque me gusta estar cerca de ti",
    "Porque tu olor es mi favorito",
    "Porque mi corazon es mas tuyo que mío",
    "Porque eres mi persona favorita",
    "Porque amo tus abrazos",
    "Porque te amo"
  ]
];

let roundIndex = 0;

const SCRATCH_RADIUS = 38;      
const REVEAL_THRESHOLD = 0.30;  

btnMenu.addEventListener("click", () => {
  window.location.href = "menu.html"; 
});

btnNext.addEventListener("click", () => {
  roundIndex++;
  renderRound();
});

function renderRound(){
  grid.innerHTML = "";
  btnNext.disabled = true;

  const lastRound = roundIndex === rounds.length - 1;
  btnMenu.disabled = !lastRound;

  rounds[roundIndex].forEach((text) => {
    grid.appendChild(createScratchCard(text));
  });

  btnNext.textContent = lastRound ? "Último →" : "Siguiente →";
}

function createScratchCard(text){
  const card = document.createElement("article");
  card.className = "card";

  const frame = document.createElement("div");
  frame.className = "frame";

  const content = document.createElement("div");
  content.className = "content";
  content.textContent = text;

  const canvas = document.createElement("canvas");

  card.append(frame, content, canvas);

  requestAnimationFrame(() => setupCanvasScratch(card, canvas));

  return card;
}

function paintMetallicLayer(ctx, w, h){
  const g = ctx.createLinearGradient(0, 0, w, h);
  g.addColorStop(0.00, "#d9d9d9");
  g.addColorStop(0.20, "#bcbcbc");
  g.addColorStop(0.45, "#f1f1f1");
  g.addColorStop(0.70, "#b7b7b7");
  g.addColorStop(1.00, "#e6e6e6");

  ctx.globalCompositeOperation = "source-over";
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);

  ctx.globalAlpha = 0.12;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 2;
  for (let i = -h; i < w; i += 18) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i + h, h);
    ctx.stroke();
  }

  ctx.globalAlpha = 0.10;
  ctx.fillStyle = "#000";
  for (let i=0; i<220; i++){
    ctx.beginPath();
    ctx.arc(Math.random()*w, Math.random()*h, Math.random()*1.6+0.4, 0, Math.PI*2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;
}


function confettiMini(card){
  const n = 18;
  for(let i=0;i<n;i++){
    const dot = document.createElement("span");
    dot.style.position = "absolute";
    dot.style.left = (50 + (Math.random()*30 - 15)) + "%";
    dot.style.top = "45%";
    dot.style.width = "6px";
    dot.style.height = "6px";
    dot.style.borderRadius = "50%";
    dot.style.background = ["#ff6f7b","#ffd2d7","#6b2f2f","#ff9aa5"][Math.floor(Math.random()*4)];
    dot.style.opacity = "0.95";
    dot.style.pointerEvents = "none";
    dot.style.zIndex = "10";

    const dx = (Math.random()*60 - 30);
    const dy = (Math.random()*50 + 40);
    dot.animate(
      [
        { transform: "translate(0,0) scale(1)", opacity: 1 },
        { transform: `translate(${dx}px, ${dy}px) scale(0.9)`, opacity: 0 }
      ],
      { duration: 650, easing: "cubic-bezier(.2,.8,.2,1)" }
    );

    card.appendChild(dot);
    setTimeout(() => dot.remove(), 700);
  }
}
function setupCanvasScratch(card, canvas){
  const ctx = canvas.getContext("2d", { willReadFrequently: true });

  function ensureSizedAndPaint(){
    const w = canvas.offsetWidth;
    const h = canvas.offsetHeight;

    if (!w || !h) {
      requestAnimationFrame(ensureSizedAndPaint);
      return;
    }

    canvas.width = Math.floor(w);
    canvas.height = Math.floor(h);

    paintMetallicLayer(ctx, canvas.width, canvas.height);
  }

  ensureSizedAndPaint();
  window.addEventListener("resize", ensureSizedAndPaint, { passive:true });

  let isDown = false;
  let revealed = false;

  function getPos(e){
    const rect = canvas.getBoundingClientRect();
    const t = e.touches ? e.touches[0] : e;
    return { x: t.clientX - rect.left, y: t.clientY - rect.top };
  }

  function scratchAt(x, y){
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, SCRATCH_RADIUS, 0, Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y, SCRATCH_RADIUS * 0.55, 0, Math.PI*2);
    ctx.fill();
  }

  function checkReveal(){
    const img = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparent = 0;
    const total = img.data.length / 4;

    for(let i = 3; i < img.data.length; i += 4){
      if(img.data[i] === 0) transparent++;
    }

    if((transparent / total) >= REVEAL_THRESHOLD){
      revealCard();
    }
  }

  function revealCard(){
    if(revealed) return;
    revealed = true;

    card.animate(
      [
        { transform: "scale(1)", boxShadow: "0 18px 40px rgba(0,0,0,.08)" },
        { transform: "scale(1.03)", boxShadow: "0 22px 50px rgba(0,0,0,.12)" },
        { transform: "scale(1)", boxShadow: "0 18px 40px rgba(0,0,0,.08)" }
      ],
      { duration: 380, easing: "ease-out" }
    );

    confettiMini(card);

    card.classList.add("done");
    canvas.remove();
    updateButtons();
  }

  function updateButtons(){
    const doneCount = document.querySelectorAll(".card.done").length;
    const total = rounds[roundIndex].length;

    if(doneCount === total){
      const lastRound = roundIndex === rounds.length - 1;
      btnNext.disabled = lastRound;   // si es la última, ya no hay siguiente
      btnMenu.disabled = !lastRound;  // solo habilita menú al final
    }
  }

  // Mouse
  canvas.addEventListener("mousedown", (e) => {
    isDown = true;
    const p = getPos(e);
    scratchAt(p.x, p.y);
  }, { passive:true });

  window.addEventListener("mouseup", () => {
    if(!isDown) return;
    isDown = false;
    checkReveal();
  }, { passive:true });

  canvas.addEventListener("mousemove", (e) => {
    if(!isDown) return;
    const p = getPos(e);
    scratchAt(p.x, p.y);
  }, { passive:true });

  // Touch
  canvas.addEventListener("touchstart", (e) => {
    isDown = true;
    const p = getPos(e);
    scratchAt(p.x, p.y);
  }, { passive:false });

  canvas.addEventListener("touchmove", (e) => {
    if(!isDown) return;
    e.preventDefault();
    const p = getPos(e);
    scratchAt(p.x, p.y);
  }, { passive:false });

  canvas.addEventListener("touchend", () => {
    if(!isDown) return;
    isDown = false;
    checkReveal();
  }, { passive:true });
}


renderRound();
