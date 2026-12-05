// Put your own MP3 in this folder and enter its exact filename below.
const SONG_FILE = "your-song.mp3";

const $ = (id) => document.getElementById(id);
const welcome = $("welcome");
const letterSection = $("letterSection");
const envelopeScene = $("envelopeScene");
const sealButton = $("sealButton");
const openLetter = $("openLetter");
const pages = [...document.querySelectorAll(".message-page")];
const dots = [...document.querySelectorAll(".page-dot")];
let currentPage = 0;

function openEnvelope() {
  envelopeScene.classList.add("opened");
  burstHearts();
  window.setTimeout(showLetter, 720);
}
function showLetter() {
  welcome.classList.add("hidden");
  letterSection.classList.remove("hidden");
  window.scrollTo({top: 0, behavior: "smooth"});
  renderPage(0);
}
envelopeScene.addEventListener("click", openEnvelope);
envelopeScene.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") { event.preventDefault(); openEnvelope(); }
});
sealButton.addEventListener("click", (event) => { event.stopPropagation(); openEnvelope(); });
openLetter.addEventListener("click", showLetter);
$("backHome").addEventListener("click", () => {
  letterSection.classList.add("hidden");
  welcome.classList.remove("hidden");
  window.scrollTo({top: 0, behavior: "smooth"});
});
function renderPage(index) {
  currentPage = Math.max(0, Math.min(pages.length - 1, index));
  pages.forEach((page, i) => page.classList.toggle("active", i === currentPage));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === currentPage));
  $("prevPage").disabled = currentPage === 0;
  $("nextPage").disabled = currentPage === pages.length - 1;
  $("nextPage").textContent = currentPage === pages.length - 2 ? "one last page →" : "next page →";
  $("readCounter").textContent = `A LETTER FOR YOU · ${currentPage + 1} / ${pages.length}`;
}
$("prevPage").addEventListener("click", () => renderPage(currentPage - 1));
$("nextPage").addEventListener("click", () => renderPage(currentPage + 1));
dots.forEach(dot => dot.addEventListener("click", () => renderPage(Number(dot.dataset.go))));

function burstHearts() {
  const layer = $("sparkles");
  for (let i = 0; i < 24; i++) {
    const heart = document.createElement("span");
    heart.className = "sparkle";
    heart.textContent = i % 3 === 0 ? "✦" : "♥";
    heart.style.left = `${42 + Math.random() * 16}%`;
    heart.style.top = `${38 + Math.random() * 15}%`;
    heart.style.fontSize = `${10 + Math.random() * 17}px`;
    heart.style.animationDelay = `${Math.random() * .35}s`;
    layer.appendChild(heart);
    setTimeout(() => heart.remove(), 1500);
  }
}
function makePetal() {
  const petal = document.createElement("span");
  petal.className = "petal";
  petal.textContent = Math.random() > .5 ? "✿" : "❀";
  petal.style.left = `${Math.random() * 100}%`;
  petal.style.fontSize = `${10 + Math.random() * 13}px`;
  petal.style.setProperty("--drift", `${Math.random() * 180 - 90}px`);
  petal.style.animationDuration = `${9 + Math.random() * 9}s`;
  $("petals").appendChild(petal);
  setTimeout(() => petal.remove(), 19000);
}
setInterval(makePetal, 1700);

$("surpriseButton").addEventListener("click", () => {
  $("surpriseModal").classList.remove("hidden");
  burstHearts();
});
function closeSurprise() { $("surpriseModal").classList.add("hidden"); }
$("closeModal").addEventListener("click", closeSurprise);
$("modalOk").addEventListener("click", closeSurprise);
$("surpriseModal").addEventListener("click", (event) => {
  if (event.target === $("surpriseModal")) closeSurprise();
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeSurprise();
  if (!letterSection.classList.contains("hidden")) {
    if (event.key === "ArrowRight") renderPage(currentPage + 1);
    if (event.key === "ArrowLeft") renderPage(currentPage - 1);
  }
});
