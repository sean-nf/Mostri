const linesEl = document.getElementById('lines');
const finalEl = document.getElementById('final');
const restartBtn = document.getElementById('restart');

const sequence = [
  "[00:00:01] INITIALIZING SECURE SHELL...",
  "[00:00:02] LOADING MODULES: [████████░░] 80%",
  "[00:00:03] SCANNING NETWORK INTERFACES...",
  "[00:00:04] FOUND 4 DEVICES — ESTABLISHING HANDSHAKE",
  "[00:00:06] INJECTING PLAYFUL_PAYLOAD.bin",
  "[00:00:08] SIMULATING COMMANDS...",
  "USER@HOST:~$ echo \"Hola...\"",
  "USER@HOST:~$ echo \"¿Estás ahí?\"",
  "[00:00:11] BYPASSING HUMOR_FILTER...",
  "[00:00:13] EXECUTING PRANK_SEQUENCE v1.0",
  "[00:00:15] DEPLOYING MESSAGE..."
];

function typeLines(arr, i=0){
  if(i>=arr.length) return showFinal();
  const text = arr[i] + "\n";
  let idx = 0;
  const interval = setInterval(()=>{
    linesEl.textContent += text[idx++] || '';
    linesEl.scrollTop = linesEl.scrollHeight;
    if(idx >= text.length){
      clearInterval(interval);
      setTimeout(()=> typeLines(arr, i+1), 420 + Math.random()*600);
    }
  }, 26 + Math.random()*40);
}

function showFinal(){
  setTimeout(()=>{
    linesEl.textContent += "\n[00:00:19] ACCESS: GRANTED\n\n";
    linesEl.scrollTop = linesEl.scrollHeight;
    finalEl.classList.remove('hidden');
    flashFinal();
  }, 800);
}

function flashFinal(){
  const big = document.querySelector('.big');
  let flashes = 0;
  const t = setInterval(()=>{
    big.style.opacity = big.style.opacity === '0' ? '1' : '0';
    if(++flashes > 6){
      clearInterval(t);
      big.style.opacity = '1';
    }
  }, 120);
}

typeLines(sequence);

restartBtn?.addEventListener('click', ()=>{
  linesEl.textContent = "";
  finalEl.classList.add('hidden');
  typeLines(sequence);
});