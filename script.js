const toggleBtn = document.getElementById("theme-toggle");
const body = document.body;
const overlay = document.getElementById("overlay");

// Theme Toggle
toggleBtn.addEventListener("click", () => {
  body.classList.toggle("light");
  toggleBtn.textContent = body.classList.contains("light") ? "☀️" : "🌙";
});

// Animasi Progress Bar
window.addEventListener("load", () => {
  const fills = document.querySelectorAll(".fill");
  fills.forEach(fill => {
    const percent = fill.getAttribute("data-percent");
    setTimeout(() => {
      fill.style.width = percent + "%";
      fill.textContent = percent + "%";
    }, 300);
  });
});

// Musik + Overlay
function startMusic() {
  const bgMusic = document.getElementById("bg-music");
  if (bgMusic && bgMusic.paused) {
    bgMusic.volume = 0.2;
    bgMusic.play().then(() => {
      console.log("Musik jalan 🎶");
    }).catch(err => {
      console.log("Autoplay gagal:", err);
    });
  }

  // Hilangkan overlay dengan fade
  if (overlay) {
    overlay.classList.add("hidden");
    setTimeout(() => overlay.style.display = "none", 1000);
  }

  document.removeEventListener("click", startMusic);
  document.removeEventListener("scroll", startMusic);
}

document.addEventListener("click", startMusic, { once: true });
document.addEventListener("scroll", startMusic, { once: true });
