const hero = document.getElementById('hero');
const keys = Array.from(document.querySelectorAll('.key'));

let activeKey = null;
let audioCtx = null;
const player = new Audio();
player.crossOrigin = 'anonymous';

// চাইলে এখানে আপনার অনলাইন অডিও CDN/URL বসান:
// উদাহরণ: 'https://cdn.jsdelivr.net/gh/YOUR_USER/YOUR_REPO@main/audio'
const AUDIO_BASE_URL = '';

function playTone(index) {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtx) audioCtx = new AudioCtx();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    const now = audioCtx.currentTime;
    const scale = [261.63, 293.66, 329.63, 392.00, 440.00, 523.25, 587.33, 659.25];
    const freq = scale[index % scale.length];

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.14, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.28);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.29);
  } catch (_) {}
}

function playOnlineAudio(letter, index) {
  playTone(index);
  if (!AUDIO_BASE_URL) return;

  player.pause();
  player.currentTime = 0;
  player.src = `${AUDIO_BASE_URL}/${letter.toLowerCase()}.mp3`;
  player.play().catch(() => {});
}

function selectLetter(key, index) {
  const letter = key.dataset.letter;
  if (!letter) return;

  if (activeKey) activeKey.classList.remove('active');
  activeKey = key;
  key.classList.add('active');

  hero.classList.remove('pop');
  hero.textContent = letter;
  void hero.offsetWidth;
  hero.classList.add('pop');

  playOnlineAudio(letter, index);
}

keys.forEach((key, index) => {
  key.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    selectLetter(key, index);
  });
  if (index === 0) activeKey = key;
});
