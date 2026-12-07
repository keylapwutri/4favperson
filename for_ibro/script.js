const coverPage = document.getElementById('coverPage');
const letterPage = document.getElementById('letterPage');
const openBtn = document.getElementById('openBtn');
const backBtn = document.getElementById('backBtn');
const music = document.getElementById('backgroundMusic');
const musicBtn = document.getElementById('musicBtn');
const musicStatus = document.getElementById('musicStatus');

function showLetter() {
  coverPage.classList.remove('active');
  letterPage.classList.add('active');
  letterPage.setAttribute('aria-hidden', 'false');
  window.scrollTo({ top: 0, behavior: 'instant' });

  // Audio playback is triggered by the user's button click to comply with browser autoplay rules.
  music.volume = 0.28;
  music.play().then(() => {
    musicBtn.textContent = 'Ⅱ';
    musicBtn.setAttribute('aria-label', 'Pause background music');
    musicStatus.textContent = '♫ soft background music';
  }).catch(() => {
    musicStatus.textContent = '♫ tap play for music';
  });
}

function showCover() {
  music.pause();
  letterPage.classList.remove('active');
  letterPage.setAttribute('aria-hidden', 'true');
  coverPage.classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

openBtn.addEventListener('click', showLetter);
backBtn.addEventListener('click', showCover);
musicBtn.addEventListener('click', () => {
  if (music.paused) {
    music.play().then(() => {
      musicBtn.textContent = 'Ⅱ';
      musicBtn.setAttribute('aria-label', 'Pause background music');
      musicStatus.textContent = '♫ soft background music';
    }).catch(() => { musicStatus.textContent = 'music could not play'; });
  } else {
    music.pause();
    musicBtn.textContent = '▶';
    musicBtn.setAttribute('aria-label', 'Play background music');
    musicStatus.textContent = '♫ music paused';
  }
});
