const form = document.getElementById("name-form");
const nameInput = document.getElementById("name-input");
const intro = document.getElementById("intro");
const reveal = document.getElementById("reveal");
const personName = document.getElementById("person-name");
const noEntryBanner = document.getElementById("no-entry-banner");
const heartStage = document.getElementById("heart-stage");

let melodyInterval;
let noteIndex = 0;
let audioContext;

function burstParticles() {
  const symbols = ["♡", "✦", "♥", "✧", "❀"];

  for (let i = 0; i < 8; i++) {
    const particle = document.createElement("span");
    const angle = (Math.PI * 2 * i) / 8 + Math.random() * 0.3;
    const distance = 80 + Math.random() * 65;

    particle.className = "particle";
    particle.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    particle.style.setProperty("--x", `${Math.cos(angle) * distance}px`);
    particle.style.setProperty("--y", `${Math.sin(angle) * distance}px`);
    particle.style.setProperty("--rotation", `${Math.random() * 90 - 45}deg`);
    particle.style.fontSize = `${12 + Math.random() * 12}px`;

    heartStage.appendChild(particle);
    window.setTimeout(() => particle.remove(), 1550);
  }
}

// A gentle, original music-box melody made with the browser's Web Audio API.
function playRomanticMelody() {
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return;

  audioContext = new AudioContextClass();
  audioContext.resume();

  const melody = [
    523.25, 659.25, 783.99, 659.25,
    587.33, 698.46, 880, 698.46,
    523.25, 659.25, 783.99, 1046.5,
    880, 783.99, 659.25, 587.33
  ];
  const bass = [130.81, 164.81, 196, 146.83];

  function playNote() {
    const time = audioContext.currentTime;
    const frequency = melody[noteIndex % melody.length];
    const bassFrequency = bass[Math.floor(noteIndex / 4) % bass.length];

    const oscillator = audioContext.createOscillator();
    const volume = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(frequency, time);
    volume.gain.setValueAtTime(0.0001, time);
    volume.gain.exponentialRampToValueAtTime(0.1, time + 0.035);
    volume.gain.exponentialRampToValueAtTime(0.0001, time + 0.85);
    oscillator.connect(volume);
    volume.connect(audioContext.destination);
    oscillator.start(time);
    oscillator.stop(time + 0.9);

    if (noteIndex % 4 === 0) {
      const lowNote = audioContext.createOscillator();
      const lowVolume = audioContext.createGain();
      lowNote.type = "triangle";
      lowNote.frequency.value = bassFrequency;
      lowVolume.gain.setValueAtTime(0.0001, time);
      lowVolume.gain.exponentialRampToValueAtTime(0.045, time + 0.04);
      lowVolume.gain.exponentialRampToValueAtTime(0.0001, time + 1.3);
      lowNote.connect(lowVolume);
      lowVolume.connect(audioContext.destination);
      lowNote.start(time);
      lowNote.stop(time + 1.35);
    }

    noteIndex++;
  }

  playNote();
  melodyInterval = window.setInterval(playNote, 520);
}

function addFloatingHearts() {
  for (let i = 0; i < 15; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = ["♡", "✧", "♥"][i % 3];
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDelay = `${Math.random() * 9}s`;
    heart.style.animationDuration = `${8 + Math.random() * 8}s`;
    heart.style.fontSize = `${13 + Math.random() * 18}px`;
    document.body.appendChild(heart);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const enteredName = nameInput.value.trim();

  // Only Aakriti is allowed. Comparison ignores letter case and outer spaces.
  if (enteredName.toLowerCase() !== "aakriti") {
    noEntryBanner.hidden = false;
    nameInput.classList.remove("input-denied");
    // Restart the shake animation on repeated invalid attempts.
    void nameInput.offsetWidth;
    nameInput.classList.add("input-denied");
    nameInput.setAttribute("aria-invalid", "true");
    nameInput.focus();
    return;
  }

  noEntryBanner.hidden = true;
  nameInput.classList.remove("input-denied");
  nameInput.removeAttribute("aria-invalid");
  personName.textContent = "Aakriti";
  intro.classList.add("hide");

  window.setTimeout(() => {
    intro.hidden = true;
    reveal.hidden = false;

    // Allow the browser to render the hidden section before animating it.
    requestAnimationFrame(() => reveal.classList.add("show"));

    burstParticles();
    window.setInterval(burstParticles, 1100);
    playRomanticMelody();
  }, 550);
});

addFloatingHearts();
