const balloons = document.querySelectorAll('.balloon');

balloons.forEach((balloon, i) => {
  // Posición inicial y velocidad
  let y = Math.random() * 30;                   
  const speed = 0.35 + Math.random() * 0.35;     
  const drift = (Math.random() * 0.6) - 0.3;     

  function animate() {
    y -= speed;

    if (y < -80) y = 120;


    balloon.style.transform = `translate3d(${drift * 12}px, ${y}px, 0)`;

    requestAnimationFrame(animate);
  }

  animate();
});



const smileBtn = document.getElementById('smileBtn');

let audioCtx;
function playClickSound() {
  audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();

  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();

  osc.type = "sine";
  osc.frequency.value = 660; 
  gain.gain.value = 0.08;    

  osc.connect(gain);
  gain.connect(audioCtx.destination);

  osc.start();
  osc.stop(audioCtx.currentTime + 0.12); 
}

smileBtn.addEventListener('click', () => {
  playClickSound();


  setTimeout(() => {
    window.location.href = 'pages/menu.html';
  }, 140);
});
 