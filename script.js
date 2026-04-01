document.addEventListener('DOMContentLoaded', () => {
  const surpriseBtn = document.getElementById('surprise-btn');
  const arrow = document.getElementById('arrow');
  const prankMedia = document.getElementById('prank-media');
  const cursorUrl = 'https://i.imgur.com/4NJl8bk.png'; // tiny transparent Rick head

  if (surpriseBtn) surpriseBtn.classList.add('show');
  if (arrow) arrow.classList.add('show');
  // no return button anymore

  function throwConfetti() {
    const container = document.getElementById('confetti');
    if (!container) return;
    for (let i = 0; i < 80; i++) {
      const piece = document.createElement('span');
      piece.style.left = Math.random() * 100 + 'vw';
      piece.style.background = [ 'var(--pop)', 'var(--pop-2)', 'var(--pop-3)' ][Math.floor(Math.random()*3)];
      piece.style.animationDelay = Math.random() * 0.8 + 's';
      piece.style.transform = `rotate(${Math.random()*360}deg)`;
      container.appendChild(piece);
      setTimeout(() => piece.remove(), 3200);
    }
  }

  function randomCursorSwap() {
    if (Math.random() < 0.18) {
      document.body.style.cursor = `url(${cursorUrl}) 16 16, auto`;
      setTimeout(() => document.body.style.cursor = 'default', 3000);
    }
  }
  setInterval(randomCursorSwap, 12000);

  // Cursor trail (fine pointers only)
  const allowTrail = window.matchMedia('(pointer: fine)').matches;
  let lastTrail = 0;
  document.addEventListener('mousemove', (e) => {
    if (!allowTrail) return;
    const now = performance.now();
    if (now - lastTrail < 40) return;
    lastTrail = now;
    const dot = document.createElement('span');
    dot.className = 'trail-dot';
    const icons = ['✨','❤️','⭐','💫','🔥'];
    dot.textContent = icons[Math.floor(Math.random()*icons.length)];
    const size = 16 + Math.random()*8;
    dot.style.fontSize = `${size}px`;
    dot.style.left = `${e.clientX + (Math.random()*8-4)}px`;
    dot.style.top = `${e.clientY + (Math.random()*8-4)}px`;
    document.body.appendChild(dot);
    setTimeout(() => dot.remove(), 1000);
  });

  if (surpriseBtn) {
    surpriseBtn.addEventListener('click', () => {
      const mainScreen = document.getElementById('main-screen');
      const prankScreen = document.getElementById('prank-screen');
      if (mainScreen) mainScreen.style.display = 'none';
      if (prankScreen) prankScreen.style.display = 'grid';
      document.body.classList.add('prank-bg');
      surpriseBtn.remove();
      if (arrow) arrow.remove();
      throwConfetti();

    });
  }

});
