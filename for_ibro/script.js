
const coverPage = document.getElementById('coverPage');
const letterPage = document.getElementById('letterPage');

const openBtn = document.getElementById('openBtn');
const backBtn = document.getElementById('backBtn');

const music = document.getElementById('backgroundMusic');
const musicBtn = document.getElementById('musicBtn');
const musicStatus = document.getElementById('musicStatus');

// Update tampilan tombol musik
function updateMusicButton() {
  if (music.paused) {
    musicBtn.textContent = '▶';
    musicBtn.setAttribute(
      'aria-label',
      'Play background music'
    );
    musicStatus.textContent = '♫ music paused';
  } else {
    musicBtn.textContent = 'Ⅱ';
    musicBtn.setAttribute(
      'aria-label',
      'Pause background music'
    );
    musicStatus.textContent = '♫ soft background music';
  }
}

// Putar musik
function playMusic() {
  music.volume = 0.4;

  music.play()
    .then(() => {
      updateMusicButton();
    })
    .catch((error) => {
      console.log('Music error:', error);
      musicStatus.textContent = '♫ tap play for music';
      updateMusicButton();
    });
}

// Tombol Happy Reading
function showLetter() {

  // Putar musik ketika tombol ditekan
  playMusic();

  // Buka halaman surat
  coverPage.classList.remove('active');
  letterPage.classList.add('active');

  letterPage.setAttribute('aria-hidden', 'false');

  window.scrollTo({
    top: 0,
    behavior: 'instant'
  });
}

// Tombol kembali ke cover
function showCover() {

  music.pause();

  updateMusicButton();

  letterPage.classList.remove('active');
  letterPage.setAttribute('aria-hidden', 'true');

  coverPage.classList.add('active');

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Klik Happy Reading
openBtn.addEventListener('click', showLetter);

// Klik tombol kembali
backBtn.addEventListener('click', showCover);

// Tombol pause dan play musik
musicBtn.addEventListener('click', () => {

  if (music.paused) {
    playMusic();
  } else {
    music.pause();
    updateMusicButton();
  }

});

// Sinkronisasi status musik
music.addEventListener('play', updateMusicButton);
music.addEventListener('pause', updateMusicButton);

