// ---------- Menú de navegación (móvil) ----------
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
const isOpen = navLinks.classList.toggle('open');
navToggle.setAttribute('aria-expanded', isOpen);
});

// Cierra el menú al elegir una sección (en móvil)
navLinks.querySelectorAll('a').forEach(link => {
link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', false);
});
});

// ---------- Botón "Escuchar el pulso" (equalizador) ----------
const playBtn = document.getElementById('playBtn');
const playIcon = document.getElementById('playIcon');
const playLabel = document.getElementById('playLabel');
const equalizer = document.getElementById('equalizer');
let audioContext;
let pulseTimer;

function playBeat() {
  const now = audioContext.currentTime;
  [0, 0.28].forEach((delay, index) => {
    const oscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();
    oscillator.type = 'sine';
    oscillator.frequency.setValueAtTime(index === 0 ? 120 : 175, now + delay);
    volume.gain.setValueAtTime(0.0001, now + delay);
    volume.gain.exponentialRampToValueAtTime(0.12, now + delay + 0.01);
    volume.gain.exponentialRampToValueAtTime(0.0001, now + delay + 0.16);
    oscillator.connect(volume);
    volume.connect(audioContext.destination);
    oscillator.start(now + delay);
    oscillator.stop(now + delay + 0.17);
  });
}

function startPulse() {
  audioContext = audioContext || new (window.AudioContext || window.webkitAudioContext)();
  audioContext.resume();
  playBeat();
  pulseTimer = window.setInterval(playBeat, 700);
}

function stopPulse() {
  window.clearInterval(pulseTimer);
  pulseTimer = undefined;
}

playBtn.addEventListener('click', () => {
const isPlaying = equalizer.classList.toggle('playing');
if (isPlaying) startPulse();
else stopPulse();
playBtn.setAttribute('aria-pressed', isPlaying);
playIcon.textContent = isPlaying ? '❚❚' : '▶';
playLabel.textContent = isPlaying ? 'Pausar el pulso' : 'Escuchar el pulso';
});

// ---------- Galería con modal de datos curiosos ----------
const cards = document.querySelectorAll('.card');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modalTitle');
const modalFact = document.getElementById('modalFact');
const modalClose = document.getElementById('modalClose');

function openModal(title, fact) {
  modalTitle.textContent = title;
  modalFact.textContent = fact;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

cards.forEach(card => {
  card.addEventListener('click', () => {
    openModal(card.dataset.title, card.dataset.fact);
  });
});

modalClose.addEventListener('click', closeModal);

modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

// ---------- Selector de géneros ----------
const genreButtons = document.getElementById('genreButtons');
const genreDesc = document.getElementById('genreDesc');
const genreDisplay = document.getElementById('genreDisplay');
const genreForm = document.getElementById('genreForm');
const genreName = document.getElementById('genreName');
const genreDescription = document.getElementById('genreDescription');
const formMessage = document.getElementById('formMessage');

function selectGenre(btn) {
    genreButtons.querySelectorAll('.genre-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    genreDesc.textContent = btn.dataset.desc;
    const color = btn.dataset.color;
    genreDisplay.style.borderColor = color;
    document.documentElement.style.setProperty('--accent', color);
}

genreButtons.addEventListener('click', (event) => {
  const btn = event.target.closest('.genre-btn');
  if (btn) selectGenre(btn);
});

genreForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = genreName.value.trim();
  const description = genreDescription.value.trim();
  if (!name || !description) return;

  const newButton = document.createElement('button');
  newButton.type = 'button';
  newButton.className = 'genre-btn';
  newButton.dataset.genre = name.toLowerCase().replace(/\s+/g, '-');
  newButton.dataset.color = '#8d5ec7';
  newButton.dataset.desc = description;
  newButton.textContent = name;
  genreButtons.appendChild(newButton);
  selectGenre(newButton);
  genreForm.reset();
  formMessage.textContent = `"${name}" se agregó a los géneros.`;
});
