const nav = document.getElementById("navbar");
const hamburger = document.getElementById("hamburger");
const navLinks = document.querySelector(".nav-links");

window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 50);
});

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    navLinks.classList.remove("open");
  });
});

const track = document.getElementById("track");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const cardWidth = 245;

const scrollByCard = (dir) => track.scrollBy({ left: dir * scrollWidth, behavior: "smooth" });
nextBtn.addEventListener("click", () => scrollByCard(1));
prevBtn.addEventListener("click", () => scrollByCard(-1));

const revealElements = document.querySelectorAll(".card, .plan, .artist-card, .song-card");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
revealElements.forEach((el) => el.classList.add("reveal"));
revealElements.forEach((el) => io.observe(el));

const step = () => {
  if (!track.scrollLeft) requestAnimationFrame(step);
};
requestAnimationFrame(step);

const playBtn = document.getElementById("playBtn");
const songBar = document.getElementById("songBar");
const songStatus = document.getElementById("songStatus");
const progressFill = document.getElementById("progressFill");
const timeDisplay = document.getElementById("timeDisplay");
const audio = document.getElementById("audio");

const formatTime = (secs) => {
  if (isNaN(secs)) return "0:00";
  const m = Math.floor(secs / 60);
  const s = Math.floor(secs % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
};

audio.addEventListener("timeupdate", () => {
  progressFill.style.width = `${(audio.currentTime / audio.duration) * 100}%`;
  timeDisplay.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("ended", () => {
  songStatus.textContent = "Paused";
  playBtn.innerHTML = "&#9654;";
});

audio.addEventListener("error", () => {
  songStatus.textContent = "song.mp3 not found";
  progressFill.style.width = "0%";
  timeDisplay.textContent = "0:00";
});

function toggleSong() {
  if (audio.paused) {
    songStatus.textContent = "Playing";
    songBar.classList.add("active");
    playBtn.innerHTML = "&#10074;&#10074;";
    audio.play().then(() => {
      timeDisplay.textContent = formatTime(audio.currentTime);
    }).catch(() => {
      songStatus.textContent = "Error";
    });
  } else {
    audio.pause();
    songStatus.textContent = "Paused";
    playBtn.innerHTML = "&#9654;";
  }
}

playBtn.addEventListener("click", toggleSong);

const emailForm = document.getElementById("emailForm");
const formMsg = document.getElementById("formMsg");

emailForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailRegex.test(email)) {
    formMsg.textContent = "Please enter a valid email address.";
    formMsg.className = "form-msg error";
    return;
  }

  formMsg.textContent = "You're in! Check your inbox for your free trial.";
  formMsg.className = "form-msg success";
  emailForm.reset();
});