const intro = document.getElementById('intro');
const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const song = document.getElementById('song');
const musicBtn = document.getElementById('music');
const musicLabel = document.getElementById('musicLabel');
const petalBox = document.getElementById('petals');

/* Petals: a few, drifting slowly */
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion) {
  for (let i = 0; i < 14; i++) {
    const p = document.createElement('span');
    p.className = 'petal';
    p.style.left = Math.random() * 100 + '%';
    p.style.setProperty('--drift', (Math.random() * 120 - 60) + 'px');
    p.style.animationDuration = (12 + Math.random() * 12) + 's';
    p.style.animationDelay = (-Math.random() * 20) + 's';
    p.style.transform = `scale(${0.6 + Math.random() * 0.8})`;
    petalBox.appendChild(p);
  }
}

/* Music */
function setPlaying(on) {
  musicBtn.classList.toggle('playing', on);
  musicBtn.setAttribute('aria-pressed', on);
  musicBtn.setAttribute('aria-label', on ? 'Pause song' : 'Play song');
  musicLabel.textContent = on ? 'playing' : 'play our song';
}

function playSong() {
  song.volume = 0.7;
  return song.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
}

musicBtn.addEventListener('click', () => {
  if (song.paused) playSong();
  else { song.pause(); setPlaying(false); }
});

/* Open the envelope */
function openLetter() {
  envelope.classList.add('open');
  playSong(); // allowed because it follows a tap
  setTimeout(() => intro.classList.add('gone'), 1100);
  setTimeout(() => {
    intro.hidden = true;
    letter.hidden = false;
    musicBtn.hidden = false;
    window.scrollTo(0, 0);
    revealParagraphs();
  }, 2000);
}
envelope.addEventListener('click', openLetter, { once: true });

/* Paragraphs fade in as you read */
function revealParagraphs() {
  const items = document.querySelectorAll('.paper > *');
  items.forEach(el => el.classList.add('reveal'));
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: 0.25 });
  items.forEach(el => io.observe(el));
}
