(() => {
  // Midnight in India: 1 January 2027, 00:00:00 IST (UTC+05:30).
  const target = new Date("2026-12-31T00:00:00+05:30").getTime();
  const $ = (id) => document.getElementById(id);
  const countdownScreen = $("countdownScreen");
  const greetingScreen = $("greetingScreen");
  const letterScreen = $("letterScreen");
  const song = $("loveSong");
  const soundToggle = $("soundToggle");
  let transitioned = false;
  let musicStarted = false;

  function pad(value) { return String(value).padStart(2, "0"); }

  function updateCountdown() {
    const remaining = Math.max(0, target - Date.now());
    const totalSeconds = Math.floor(remaining / 1000);
    $("days").textContent = pad(Math.floor(totalSeconds / 86400));
    $("hours").textContent = pad(Math.floor((totalSeconds % 86400) / 3600));
    $("minutes").textContent = pad(Math.floor((totalSeconds % 3600) / 60));
    $("seconds").textContent = pad(totalSeconds % 60);

    if (remaining <= 0 && !transitioned) {
      transitioned = true;
      showGreeting();
    }
  }

  function showGreeting() {
    countdownScreen.classList.remove("is-active");
    greetingScreen.classList.add("is-active");
    // Let the greeting have its moment, then reveal the letter automatically.
    window.setTimeout(() => {
      greetingScreen.classList.remove("is-active");
      letterScreen.classList.add("is-active");
    }, 6500);
  }

  async function startMusic() {
    if (musicStarted) return;
    try {
      await song.play();
      musicStarted = true;
      soundToggle.classList.add("playing");
      soundToggle.querySelector(".sound-label").textContent = "Playing";
    } catch (_) {
      soundToggle.querySelector(".sound-label").textContent = "Tap for music";
    }
  }

  // First user interaction unlocks audio on browsers that block autoplay.
  document.addEventListener("pointerdown", startMusic, { once: true });
  soundToggle.addEventListener("click", async (event) => {
    event.stopPropagation();
    if (song.paused) {
      try {
        await song.play();
        soundToggle.querySelector(".sound-label").textContent = "Playing";
      } catch (_) {
        soundToggle.querySelector(".sound-label").textContent = "Tap again";
      }
    } else {
      song.pause();
      soundToggle.querySelector(".sound-label").textContent = "Paused";
    }
  });

  updateCountdown();
  window.setInterval(updateCountdown, 250);
})();
