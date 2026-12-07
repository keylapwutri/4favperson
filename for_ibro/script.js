
const coverPage = document.getElementById("coverPage");
const letterPage = document.getElementById("letterPage");

const openBtn = document.getElementById("openBtn");
const backBtn = document.getElementById("backBtn");

const music = document.getElementById("backgroundMusic");
const musicBtn = document.getElementById("musicBtn");
const musicStatus = document.getElementById("musicStatus");

// Update tampilan tombol musik
function updateMusicButton(isPlaying) {
  if (isPlaying) {
    musicBtn.textContent = "Ⅱ";
    musicBtn.setAttribute("aria-label", "Pause background music");
    musicStatus.textContent = "♫ soft background music";
  } else {
    musicBtn.textContent = "▶";
    musicBtn.setAttribute("aria-label", "Play background music");
    musicStatus.textContent = "♫ music paused";
  }
}

// Memulai musik
function playMusic() {
  music.volume = 0.35;

  const playPromise = music.play();

  if (playPromise !== undefined) {
    playPromise
      .then(() => {
        updateMusicButton(true);
      })
      .catch((error) => {
        console.log("Music playback error:", error);
        musicStatus.textContent = "♫ tap play for music";
        updateMusicButton(false);
      });
  }
}

// Membuka halaman surat
function showLetter() {

  // Musik dipanggil langsung dari klik pengguna
  playMusic();

  coverPage.classList.remove("active");
  letterPage.classList.add("active");

  letterPage.setAttribute("aria-hidden", "false");

  window.scrollTo({
    top: 0,
    behavior: "auto"
  });
}

// Kembali ke cover
function showCover() {

  music.pause();

  updateMusicButton(false);

  letterPage.classList.remove("active");
  letterPage.setAttribute("aria-hidden", "true");

  coverPage.classList.add("active");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

// Tombol Happy Reading
openBtn.addEventListener("click", showLetter);

// Tombol kembali
backBtn.addEventListener("click", showCover);

// Tombol pause dan play musik
musicBtn.addEventListener("click", () => {

  if (music.paused) {
    playMusic();
  } else {
    music.pause();
    updateMusicButton(false);
  }

});

// Sinkronisasi status musik
music.addEventListener("ended", () => {
  updateMusicButton(false);
});

music.addEventListener("pause", () => {
  updateMusicButton(false);
});

music.addEventListener("play", () => {
  updateMusicButton(true);
});
