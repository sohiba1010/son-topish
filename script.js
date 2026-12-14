
const MIN = 1;
const MAX = 100;
const STORAGE_KEY = "son_topish_best";

// HTML ELEMENTLARI
const form = document.getElementById("guess-form");
const input = document.getElementById("guess-input");
const submitBtn = form.querySelector("button[type='submit']");
const feedbackEl = document.getElementById("feedback");
const attemptsEl = document.getElementById("attempts");
const bestScoreEl = document.getElementById("best-score");
const historyEl = document.getElementById("history");
const restartBtn = document.getElementById("restart-btn");

// O'YIN O'ZGARUVCHILARI
let secretNumber = 0;
let attempts = 0;
let gameOver = false;

// ENG YAXSHI NATIJA
function getBestScore() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === null ? null : Number(saved);
  } catch (error) {
    console.error("Saqlash xatosi:", error);
    return null;
  }
}

// NATIJANI KO'RSATISH
function renderBestScore() {
  const best = getBestScore();
  bestScoreEl.textContent = best !== null ? `${best} ta` : "—";
}

// XABAR CHIQARISH
function setFeedback(message, type = "") {
  feedbackEl.textContent = message;
  feedbackEl.className = `feedback ${type}`.trim();
}

// TARIXGA SON QO'SHISH
function addHistoryChip(guess, hint) {
  const chip = document.createElement("span");
  chip.className = "chip";
  chip.textContent = `${guess} (${hint})`;
  historyEl.appendChild(chip);
}

// YANGI O'YIN
function startGame() {
  secretNumber = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;

  attempts = 0;
  gameOver = false;

  attemptsEl.textContent = "0";
  historyEl.innerHTML = "";
  input.value = "";

  input.disabled = false;
  submitBtn.disabled = false;

  setFeedback("Taxminingizni kiriting va «Tekshirish» tugmasini bosing.");

  renderBestScore();


  // CONSOLE
  console.clear();
  console.log("🎮 YANGI O'YIN BOSHLANDI!");
  console.log("🎯 Yashirin son:", secretNumber);
  console.log("📌 Son oralig'i:", MIN, "-", MAX);

  input.focus();
}

// SONNI TEKSHIRISH
form.addEventListener("submit", function(event) {
  event.preventDefault();

  if (gameOver) return;

  const value = input.value.trim();
  const guess = Number(value);

  console.log("----------------------");
  console.log("Siz kiritgan son:", guess);
  console.log("To'g'ri javob:", secretNumber);

  // NOTO'G'RI SON
  if (
    value === "" ||
    !Number.isInteger(guess) ||
    guess < MIN ||
    guess > MAX
  ) {
    setFeedback(
      `Iltimos, ${MIN} dan ${MAX} gacha butun son kiriting.`,
      "error"
    );

    console.warn("⚠️ Noto'g'ri son kiritildi!");
    return;
  }

  attempts++;
  attemptsEl.textContent = String(attempts);

  console.log("Urinishlar:", attempts);

  // KICHIK SON
  if (guess < secretNumber) {
    setFeedback("Yashirin son kattaroq! Yana urinib ko'ring.", "low");
    addHistoryChip(guess, "↑");

    console.log("📈 Yashirin son kattaroq!");
  }

  // KATTA SON
  else if (guess > secretNumber) {
    setFeedback("Yashirin son kichikroq! Yana urinib ko'ring.", "high");
    addHistoryChip(guess, "↓");

    console.log("📉 Yashirin son kichikroq!");
  }

  // TO'G'RI JAVOB
  else {
    setFeedback(
      `Tabriklaymiz! ${secretNumber} sonini ${attempts} urinishda topdingiz!`,
      "win"
    );

    addHistoryChip(guess, "✓");

    gameOver = true;
    input.disabled = true;
    submitBtn.disabled = true;

    console.log("🎉 TO'G'RI JAVOB!");
    console.log("🏆 Siz", attempts, "urinishda topdingiz!");

    // REKORDNI SAQLASH
    const currentBest = getBestScore();

    if (currentBest === null || attempts < currentBest) {
      try {
        localStorage.setItem(STORAGE_KEY, String(attempts));
        renderBestScore();

        console.log("🏆 Yangi rekord!");
      } catch (error) {
        console.error("Rekordni saqlashda xato:", error);
      }
    }
  }

  input.value = "";

  if (!gameOver) {
    input.focus();
  }
});

// YANGI O'YIN TUGMASI
restartBtn.addEventListener("click", function() {
  console.log("🔄 O'yin qayta boshlandi!");
  startGame();
});

// O'YINNI BOSHLASH
startGame();
