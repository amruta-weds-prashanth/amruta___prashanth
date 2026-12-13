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

const openLink = document.querySelector("#open");
const invitationHeading = document.querySelector("#invitation h2");
openLink.addEventListener("click", () => {
  document.getElementById("details").hidden = false;
  document.querySelector("footer").hidden = false;
  openLink.setAttribute("aria-expanded", "true");
  document.querySelector(".cover").classList.add("opened");
  invitationHeading.focus({ preventScroll: true });
  document.getElementById("invitation").scrollIntoView();
  startMusic();
});

function startMusic() {
  const frame = document.getElementById("player");
  if (frame.hasAttribute("src")) return;

  const track = "-2w18bd-ZQ4";
  const parameters = new URLSearchParams({
    enablejsapi: 1, origin: location.origin, playsinline: 1,
    autoplay: 1, loop: 1, playlist: track
  });
  frame.src = "https://www.youtube.com/embed/" + track + "?" + parameters;

  // Native YouTube controls remain available if the API is blocked.
  const toggle = document.getElementById("music-toggle");
  window.onYouTubeIframeAPIReady = () => {
    const player = new YT.Player("player", {
      events: {
        onReady() {
          player.setVolume(25);
          toggle.hidden = false;
          updateLabel();
        },
        onStateChange: updateLabel,
        onAutoplayBlocked: updateLabel,
        onError() { toggle.hidden = true; }
      }
    });

    function playing() {
      const state = player.getPlayerState();
      return state === YT.PlayerState.PLAYING || state === YT.PlayerState.BUFFERING;
    }

    function updateLabel() {
      toggle.textContent = playing() ? "Pause music" : "Play music";
    }

    toggle.addEventListener("click", () => {
      if (playing()) player.pauseVideo();
      else player.playVideo();
    });
  };
  const api = document.createElement("script");
  api.src = "https://www.youtube.com/iframe_api";
  document.head.appendChild(api);
}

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
