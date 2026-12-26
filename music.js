const music = document.getElementById('bg-music');
const overlay = document.getElementById('entry-overlay');

if (music) {
  music.volume = 0.3;
}

const enterSite = () => {
  if (music) {
    music.play().catch(() => {});
  }
  if (overlay) {
    overlay.classList.add('hidden');
  }
};

if (overlay) {
  overlay.addEventListener('click', enterSite, { once: true });
}


