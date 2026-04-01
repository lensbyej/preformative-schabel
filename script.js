// Surprise button shows immediately now
const surpriseBtn = document.getElementById('surprise-btn');
const arrow = document.getElementById('arrow');
surpriseBtn.classList.add('show');
arrow.classList.add('show');

const prankVideo = document.getElementById('prank-video');
const returnBtn = document.getElementById('return-btn');
// Return button should be visible immediately
returnBtn.classList.add('show');
let returnTargetIndex = 0;

// Confetti helper
function throwConfetti() {
  const container = document.getElementById('confetti');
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

// Fake cursor gag: swap cursor to dancing Rick for 3s occasionally
const cursorUrl = 'https://i.imgur.com/4NJl8bk.png'; // tiny transparent Rick head
function randomCursorSwap() {
  if (Math.random() < 0.18) {
    document.body.style.cursor = `url(${cursorUrl}) 16 16, auto`;
    setTimeout(() => document.body.style.cursor = 'default', 3000);
  }
}
setInterval(randomCursorSwap, 12000);

// Surprise button handler
surpriseBtn.addEventListener('click', () => {
  document.getElementById('main-screen').style.display = 'none';
  document.getElementById('prank-screen').style.display = 'grid';
  document.body.classList.add('prank-bg');
  surpriseBtn.remove();
  arrow.remove();
  throwConfetti();

  // Seek prank video to 20s then play
  if (prankVideo.readyState >= 1) {
    prankVideo.currentTime = 20;
    prankVideo.play().catch(() => {});
  } else {
    prankVideo.addEventListener('loadedmetadata', () => {
      prankVideo.currentTime = 20;
      prankVideo.play().catch(() => {});
    }, { once: true });
  }
});

// Return to safety -> replace prank video with target iframe
returnBtn.addEventListener('click', () => {
  const wrapper = prankVideo.parentElement;
  const targets = [
    `
    <video playsinline autoplay controls loop muted style="width:100%;height:100%;object-fit:cover;" aria-label="Never Gonna Give You Up">
      <source src="https://upload.wikimedia.org/wikipedia/commons/8/89/Rick_Astley_-_Never_Gonna_Give_You_Up_-_Festival_de_Vi%C3%B1a_del_Mar_2016_HD.webm" type="video/webm" />
      Sorry, your browser can't play this video.
    </video>
    `,
    `
    <iframe width="560" height="315"
      src="https://player.vimeo.com/video/739387770?autoplay=1&title=0&byline=0&portrait=0&loop=1&background=0"
      title="Smash Mouth - All Star (Vimeo)"
      frameborder="0"
      allow="autoplay; fullscreen; picture-in-picture"
      allowfullscreen
      style="width:100%;height:100%;border:none;"></iframe>
    `
  ];

  wrapper.innerHTML = targets[returnTargetIndex];
  returnTargetIndex = (returnTargetIndex + 1) % targets.length;
});
