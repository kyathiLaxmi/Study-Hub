function goHome() {
    window.location.href = "home.html";
}
const wordsBank = [
  { word: "Resilient", meaning: "Able to recover quickly", example: "She is resilient in tough times." },
  { word: "Serene", meaning: "Calm and peaceful", example: "The lake was serene." },
  { word: "Meticulous", meaning: "Very careful", example: "He is meticulous in his work." },
  { word: "Optimistic", meaning: "Hopeful about future", example: "She is optimistic." },
  { word: "Hesitant", meaning: "Uncertain to act", example: "He was hesitant." },
  { word: "Diligent", meaning: "Hard working", example: "She is diligent." },
  { word: "Innovative", meaning: "Creative and new ideas", example: "Innovative thinking wins." },
  { word: "Grateful", meaning: "Thankful", example: "I am grateful." },
  { word: "Confident", meaning: "Self assured", example: "He sounds confident." },
  { word: "Persistent", meaning: "Never giving up", example: "She is persistent." },
  { word: "Adaptable", meaning: "Can adjust easily", example: "He is adaptable." },
  { word: "Empathy", meaning: "Understanding others feelings", example: "Empathy matters." },
  { word: "Integrity", meaning: "Honesty and morals", example: "She has integrity." }
];

// 🔹 Utility
function shuffle(arr) {
  return arr.sort(() => 0.5 - Math.random());
}

// 🔹 Get today string
function getToday() {
  return new Date().toDateString();
}

// 🔹 Generate 7 words safely
function generateWords() {
  let usedWords = JSON.parse(localStorage.getItem("usedWords")) || [];

  // Reset if less words available
  let available = wordsBank.filter(w => !usedWords.includes(w.word));
  if (available.length < 7) {
    usedWords = [];
    available = wordsBank;
  }

  const selected = shuffle(available).slice(0, 7);

  localStorage.setItem("todayWords", JSON.stringify(selected));
  localStorage.setItem("usedWords", JSON.stringify([...usedWords, ...selected.map(w => w.word)]));
  localStorage.setItem("wordDate", getToday());
}

// 🔹 Display
function displayWords() {
  const wordsArea = document.getElementById("wordsArea");
  const todayWords = JSON.parse(localStorage.getItem("todayWords")) || [];

  wordsArea.innerHTML = "";
  todayWords.forEach(w => {
    wordsArea.innerHTML += `
      <div class="word">
        <strong>${w.word}</strong><br>
        <em>${w.meaning}</em><br>
        Example: ${w.example}
      </div>
    `;
  });
}

// 🔹 Daily check
function dailyCheck() {
  const savedDate = localStorage.getItem("wordDate");
  if (savedDate !== getToday()) {
    generateWords();
  }
  displayWords();
}

// 🔹 Midnight auto reset
function midnightReset() {
  const now = new Date();
  const midnight = new Date();
  midnight.setHours(24, 0, 0, 0);

  setTimeout(() => {
    generateWords();
    displayWords();
    midnightReset();
  }, midnight - now);
}

// INIT
dailyCheck();
midnightReset();
