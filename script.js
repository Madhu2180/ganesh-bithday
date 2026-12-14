const screens = [...document.querySelectorAll('.screen')];
let pin = '';
const CORRECT_PASSWORD = '2003'; // Change this value if you want a different password.

function showScreen(id) {
  const target = document.getElementById(id);
  if (!target) return;
  screens.forEach(screen => screen.classList.toggle('active', screen === target));
  window.scrollTo({ top: 0, behavior: 'smooth' });
  pin = '';
  updatePin();
}
document.addEventListener('click', event => {
  const nav = event.target.closest('[data-go]');
  if (nav) showScreen(nav.dataset.go);
});
document.querySelectorAll('[data-go]').forEach(el => {
  if (el.tagName === 'A') el.addEventListener('click', e => e.preventDefault());
});

const pinDisplay = document.getElementById('pinDisplay');
const passwordError = document.getElementById('passwordError');
function updatePin() {
  [...pinDisplay.children].forEach((dot, index) => {
    dot.textContent = pin[index] ? '●' : '_';
  });
}
function submitPin() {
  if (pin.length !== 4) return;
  if (pin === CORRECT_PASSWORD) {
    passwordError.textContent = '';
    showScreen('unlocked');
  } else {
    passwordError.textContent = 'Not quite, baby. Try again! ♥';
    setTimeout(() => showScreen('wrong'), 450);
  }
}
document.getElementById('keypad').addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.digit) {
    if (pin.length < 4) pin += button.dataset.digit;
    updatePin();
    if (pin.length === 4) setTimeout(submitPin, 250);
  } else if (button.dataset.action === 'clear') {
    pin = ''; passwordError.textContent = ''; updatePin();
  } else if (button.dataset.action === 'back') {
    pin = pin.slice(0, -1); passwordError.textContent = ''; updatePin();
  }
});

const giftData = {
  wish: {
    eyebrow: 'GIFT NO. 1 · A WISH FOR YOU',
    title: 'A wish for my baby 🎂',
    body: `<p>May you achieve every dream you have.</p><p>May you always find reasons to smile.</p><p>May life surprise you with beautiful things.</p><p>And may I always be there to cheer you on.</p><p><strong>Happy Birthday, Ganesh! ❤️</strong></p>`
  },
  memories: {
    eyebrow: 'GIFT NO. 2 · OUR LITTLE WORLD',
    title: 'Our memories 📸',
    body: `<p>Every picture has a story. Every memory has a special place in my heart.</p><p>These are some of my favourite moments with you, baby.</p><p>And I hope we create thousands more! ❤️</p><p><strong>Our memories, our story, our forever.</strong></p>`
  },
  letter: {
    eyebrow: 'GIFT NO. 3 · A LETTER FOR YOU',
    title: 'A little love note 💌',
    body: `<p>My dearest Ganesh,</p><p>Happy Birthday, my love! I don't know how to put all my feelings into words, but I want you to know how special you are to me.</p><p>Thank you for being part of my life. Your smile makes my days brighter, and the little moments we share mean more to me than you know.</p><p>I wish you success, happiness, good health and endless reasons to smile. Keep chasing your dreams, baby. I will always be cheering for you.</p><p>Today, I celebrate you — your heart, your smile, your dreams and everything that makes you YOU.</p><p>I love you so much, baby. Here's to many more memories together. ❤️</p><p><strong>With all my love,<br>Your girl 💋</strong></p>`
  }
};
const giftContent = document.getElementById('giftContent');
document.querySelectorAll('[data-gift]').forEach(button => {
  button.addEventListener('click', () => {
    const gift = giftData[button.dataset.gift];
    document.getElementById('giftEyebrow').textContent = gift.eyebrow;
    document.getElementById('giftTitle').textContent = gift.title;
    document.getElementById('giftBody').innerHTML = gift.body;
    giftContent.hidden = false;
    giftContent.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
});
document.getElementById('closeGift').addEventListener('click', () => giftContent.hidden = true);

// Let the user preview their own photos in the gallery.
document.querySelectorAll('.memory-slot input').forEach(input => {
  input.addEventListener('change', () => {
    const file = input.files && input.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    const slot = input.closest('.memory-slot');
    let img = slot.querySelector('img');
    if (!img) {
      img = document.createElement('img');
      slot.appendChild(img);
    }
    img.src = url;
    const placeholder = slot.querySelector('.photo-placeholder');
    if (placeholder) placeholder.remove();
  });
});
document.getElementById('finalUpload').addEventListener('change', event => {
  const file = event.target.files && event.target.files[0];
  if (!file) return;
  const url = URL.createObjectURL(file);
  document.getElementById('finalPhoto').innerHTML = `<img src="${url}" alt="Our favourite photo together">`;
});

// Birthday song: embedded YouTube player from the link supplied by the user.
const musicToggle = document.getElementById('musicToggle');
const musicLabel = document.getElementById('musicLabel');
const musicPanel = document.getElementById('youtubePlayerPanel');
const youtubePlayer = document.getElementById('youtubePlayer');
const closeMusic = document.getElementById('closeMusic');
const YOUTUBE_EMBED_URL = 'https://www.youtube-nocookie.com/embed/x6cF3QHFQQ8?autoplay=1&rel=0';

musicToggle.addEventListener('click', () => {
  musicPanel.hidden = false;
  // Load only after a real click so the browser permits the playback request.
  if (!youtubePlayer.src) youtubePlayer.src = YOUTUBE_EMBED_URL;
  musicLabel.textContent = 'Song is open';
});
closeMusic.addEventListener('click', () => {
  musicPanel.hidden = true;
  // Clearing the iframe source stops playback when the panel is closed.
  youtubePlayer.src = '';
  musicLabel.textContent = 'Play our song';
});

document.getElementById('playTrailer').addEventListener('click', () => {
  const button = document.getElementById('playTrailer');
  const hero = document.getElementById('streamHero');
  const bgVideo = document.getElementById('streamBgVideo');
  button.textContent = '♥ OUR STORY IS STILL BEING WRITTEN';
  button.disabled = true;
  button.style.opacity = '.85';
  if (hero) hero.classList.add('is-playing');
  if (bgVideo && !bgVideo.hidden) bgVideo.play().catch(() => {});
});

const streamVideoUpload = document.getElementById('streamVideoUpload');
if (streamVideoUpload) {
  streamVideoUpload.addEventListener('change', event => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    const bgVideo = document.getElementById('streamBgVideo');
    const bgImage = document.getElementById('streamBgImage');
    bgVideo.src = URL.createObjectURL(file);
    bgVideo.hidden = false;
    bgVideo.play().catch(() => {});
    if (bgImage) bgImage.hidden = true;
  });
}
