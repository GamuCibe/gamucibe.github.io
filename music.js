const music = document.getElementById('bg-music');

if (music) {
  music.volume = 0.3;

  const startMusic = () => {
    music.play().then(() => {
      document.removeEventListener('click', startMusic);
      document.removeEventListener('touchstart', startMusic);
      document.removeEventListener('keydown', startMusic);
    }).catch(() => {});
  };

  document.addEventListener('click', startMusic);
  document.addEventListener('touchstart', startMusic);
  document.addEventListener('keydown', startMusic);
}
