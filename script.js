// ELEMENTOS
const heartLayer = document.getElementById("heart-layer");
const flowerWrapper = document.getElementById("flowerWrapper");
const flower = document.getElementById("flower");
const letterWrapper = document.getElementById("letterWrapper");
const letterCard = document.getElementById("letterCard");
const messageText = document.getElementById("messageText");

// MENSAJE
const message = `fanyyy feliz cumpleaños pasala lindo que sepas que sos la mejor amiga de todas sos unica sabes conocerte y que me des la oportunidad de conocerte fue un gran regalo que me des esa chanse te lo agradezco mucho y no sabes lo muchisimo que te quiero una banda enana palida pasala hermoso en tu dia te lo mereces eso y mas recueda lo mucho que vales lo unica que eres y de verdad no sabes lo bien que me la paso toda la noches jugando y pasando tiempo contigo y espero que tu tambien te lo mereces porque mereces ser feliz te quiero teamo te aprecio gracias pasala bien osita linda y anda a dormir como siempre JSJAJSAJ.`;

// PALABRAS QUE VAN A CAER
const words = [
  "te quiero 💖",
  "sos la mejor ✨",
  "te aprecio 🫶",
  "sos única 🌸",
  "te adoro 💕",
  "sos especial 💫",
  "te quiero mucho ❤️",
  "mi persona favorita 🌹"
];

// ESTADOS
let flowerClicked = false;
let letterOpened = false;

// ===============================
// CORAZONES
// ===============================
function createHeart() {
  const heart = document.createElement("span");
  heart.className = "heart";
  heart.textContent = "❤";

  heart.style.left = Math.random() * 100 + "vw";

  const duration = 5 + Math.random() * 4;
  heart.style.animationDuration = duration + "s";

  heartLayer.appendChild(heart);

  setTimeout(() => heart.remove(), duration * 1000);
}

const heartInterval = setInterval(createHeart, 200);

setTimeout(() => {
  clearInterval(heartInterval);
}, 9000);

// ===============================
// FLOR
// ===============================
setTimeout(() => {
  flowerWrapper.classList.remove("hidden");
  flowerWrapper.classList.add("show");
}, 3000);

function handleFlowerClick() {
  if (flowerClicked) return;
  flowerClicked = true;

  flower.classList.add("bloom");

  setTimeout(() => {
    letterWrapper.classList.remove("hidden");
    letterWrapper.classList.add("show");
  }, 1000);
}

flower.addEventListener("click", handleFlowerClick);

// ===============================
// LLUVIA DE PALABRAS 💖
// ===============================
function createWord() {
  const word = document.createElement("span");
  word.className = "word";

  // elegir palabra aleatoria
  word.textContent = words[Math.floor(Math.random() * words.length)];

  word.style.left = Math.random() * 100 + "vw";

  const duration = 4 + Math.random() * 3;
  word.style.animationDuration = duration + "s";

  document.body.appendChild(word);

  setTimeout(() => word.remove(), duration * 1000);
}

let wordInterval;

// ===============================
// CARTA
// ===============================
function openLetter() {
  if (letterOpened) return;
  letterOpened = true;

  letterCard.classList.add("open");
  messageText.textContent = message;

  // 💖 INICIA LLUVIA DE PALABRAS
  wordInterval = setInterval(createWord, 250);

  // se detiene después de un tiempo
  setTimeout(() => {
    clearInterval(wordInterval);
  }, 8000);
}

letterCard.addEventListener("click", openLetter);