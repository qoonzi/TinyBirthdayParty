
const screens = document.querySelectorAll('.screen');

const letterModal = document.getElementById('letter-modal');

let caught = 0;

// PINDAH HALAMAN

function showScreen(id) {

  screens.forEach(screen => {

    screen.classList.toggle(
      'active',
      screen.id === id
    );

  });

  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });

}

// BUKA SURAT

document
  .getElementById('open-letter')
  .addEventListener('click', () => {

    letterModal.classList.remove('hidden');

  });

// TUTUP SURAT

document
  .getElementById('close-letter')
  .addEventListener('click', () => {

    letterModal.classList.add('hidden');

  });

// KLIK DI LUAR SURAT

letterModal.addEventListener('click', event => {

  if (event.target === letterModal) {

    letterModal.classList.add('hidden');

  }

});

// MASUK KE GAME

document
  .getElementById('to-game')
  .addEventListener('click', () => {

    letterModal.classList.add('hidden');

    showScreen('screen-game');

  });

// GAME BINTANG

const stars = document.querySelectorAll('.star');

const countText = document.getElementById('star-count');

const progressFill = document.getElementById('progress-fill');

const gameMessage = document.getElementById('game-message');

stars.forEach(star => {

  star.addEventListener('click', () => {

    if (star.classList.contains('caught')) return;

    star.classList.add('caught');

    caught++;

    countText.textContent = `${caught} / 5 stars`;

    progressFill.style.width = `${caught * 20}%`;

    if (caught === 5) {

      gameMessage.textContent =
        'Yay! You found them all! ♡';

      setTimeout(() => {

        showScreen('screen-wish');

      }, 850);

    } else {

      gameMessage.textContent =
        'One more little star! ✨';

    }

  });

});

// KE HALAMAN BUNGA

document
  .getElementById('to-flowers')
  .addEventListener('click', () => {

    showScreen('screen-flowers');

  });

// KE HALAMAN KOPI

document
  .getElementById('to-coffee')
  .addEventListener('click', () => {

    showScreen('screen-coffee');

  });

// ULANG DARI AWAL

document
  .getElementById('restart')
  .addEventListener('click', () => {

    caught = 0;

    stars.forEach(star => {

      star.classList.remove('caught');

    });

    countText.textContent = '0 / 5 stars';

    progressFill.style.width = '0%';

    gameMessage.textContent =
      'You can do it! ✨';

    showScreen('screen-envelope');

  });