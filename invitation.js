// To update the main photo, replace couple.webp or change this filename.
const photoFile = "couple.webp?v=7313";

// Paste the family's Google Maps pin URL here to enable the directions button.
const mapsUrl = "https://maps.app.goo.gl/GQXWLZYWDg8Uce3u8";

const portrait = document.querySelector(".portrait img");
if (photoFile !== portrait.getAttribute("src")) {
  portrait.src = photoFile;
}

if (mapsUrl) {
  const directions = document.querySelector("#directions");
  directions.href = mapsUrl;
  directions.hidden = false;
}

const music = document.getElementById("music");
const musicToggle = document.getElementById("music-toggle");
const musicLabel = document.getElementById("music-label");

function showMusicState() {
  musicToggle.classList.toggle("playing", !music.paused);
  musicLabel.textContent = music.paused ? "Play music" : "Pause music";
}

function playMusic() {
  if (music.error) music.load();
  music.play().catch(showMusicState);
}

music.addEventListener("play", showMusicState);
music.addEventListener("pause", showMusicState);
music.addEventListener("error", () => music.pause());
musicToggle.addEventListener("click", () => {
  if (music.paused) playMusic();
  else music.pause();
});

const openLink = document.querySelector("#open");
const invitationHeading = document.querySelector("#invitation h2");
openLink.addEventListener("click", () => {
  document.getElementById("details").hidden = false;
  document.querySelector("footer").hidden = false;
  openLink.setAttribute("aria-expanded", "true");
  document.querySelector(".cover").classList.add("opened");
  if (musicToggle.hidden) {
    musicToggle.hidden = false;
    playMusic();
  }
  invitationHeading.focus({ preventScroll: true });
  document.getElementById("invitation").scrollIntoView();
});

const countdown = document.querySelector("#countdown");
const wedding = new Date(document.querySelector(".event-time time").dateTime);
const countdownUnits = [
  ["days", 86400, Infinity],
  ["hours", 3600, 24],
  ["minutes", 60, 60],
  ["seconds", 1, 60],
].map(([id, unit, cycle]) => [document.getElementById(id), unit, cycle]);

function updateCountdown() {
  const remaining = Math.ceil((wedding - Date.now()) / 1000);
  countdown.hidden = remaining <= 0;
  if (countdown.hidden) return false;

  for (const [element, unit, cycle] of countdownUnits) {
    const value = Math.floor(remaining / unit) % cycle;
    element.textContent = String(value).padStart(2, "0");
  }
  return true;
}

if (updateCountdown()) {
  const timer = setInterval(() => {
    if (!updateCountdown()) clearInterval(timer);
  }, 1000);
}
