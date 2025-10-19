// Kanji Quiz Lite — JSON versiya (v1.3)
let kanjiList = [];
const kanjiDisplay = document.getElementById("kanji-display");
const resultDisplay = document.getElementById("result");
const answerButtons = document.querySelectorAll(".answer-btn");
const nextBtn = document.getElementById("next-btn");

let currentKanji;
let correctAnswer;

// JSON faylni yuklash
fetch("kanji_200_meanings.json")
  .then(res => res.json())
  .then(data => {
    kanjiList = data;
    loadNewKanji();
  })
  .catch(err => {
    console.error("Xatolik:", err);
    resultDisplay.textContent = "⚠️ Kanji ma'lumotlari yuklanmadi!";
  });

// Yangi kanji tanlash
function loadNewKanji() {
  const random = kanjiList[Math.floor(Math.random() * kanjiList.length)];
  currentKanji = random.kanji;
  correctAnswer = random.meaning;

  kanjiDisplay.textContent = currentKanji;

  // Javob variantlari
  const allMeanings = kanjiList.map(k => k.meaning);
  const wrongAnswers = allMeanings
    .filter(m => m !== correctAnswer)
    .sort(() => 0.5 - Math.random())
    .slice(0, 3);

  const options = [...wrongAnswers, correctAnswer].sort(() => 0.5 - Math.random());

  answerButtons.forEach((btn, i) => {
    btn.textContent = options[i];
    btn.disabled = false;
    btn.style.background = "#333";
  });

  resultDisplay.textContent = "";
}

// Javobni tekshirish
answerButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    // Tugmalarni bloklash
    answerButtons.forEach(b => (b.disabled = true));

    if (btn.textContent === correctAnswer) {
      resultDisplay.textContent = "✅ Correct!";
      btn.style.background = "#28a745";
    } else {
      resultDisplay.textContent = "❌ Wrong!";
      btn.style.background = "#c0392b";

      // To‘g‘ri javob tugmasini yashil rangda ko‘rsatish
      const correctBtn = [...answerButtons].find(b => b.textContent === correctAnswer);
      if (correctBtn) correctBtn.style.background = "#28a745";
    }
  });
});

// "Next" tugmasi
nextBtn.addEventListener("click", loadNewKanji);
