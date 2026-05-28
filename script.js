const questions = [
  // 1 - IA
  {
    img: "img/ia/pele-1966.jpg",
    type: "ia",
    explanation: "Imagem gerada por IA."
  },

  // 2 - REAL
  {
    img: "img/real/pele-1970.jpg",
    type: "real",
    explanation: "Pelé levantando a taça em 1970 — imagem real."
  },

  // 3 - IA
  {
    img: "img/ia/eusebio-bicicleta-1966.jpg",
    type: "ia",
    explanation: "Eusébio não marcou um golo de bicicleta em 1966 — imagem IA."
  },

  // 4 - REAL
  {
    img: "img/real/maradona-1986.jpg",
    type: "real",
    explanation: "Maradona em 1986 — imagem real."
  },

  // 5 - IA
  {
    img: "img/ia/torcida-brasil-1970-mosaico.jpg",
    type: "ia",
    explanation: "Torcida com mosaico gigante em 1970 — imagem IA."
  },

  // 6 - REAL
  {
    img: "img/real/ronaldo-2002.jpg",
    type: "real",
    explanation: "Ronaldo Fenômeno em 2002 — imagem real."
  },

  // 7 - IA
  {
    img: "img/ia/cruyff-taça-1974.jpg",
    type: "ia",
    explanation: "Cruyff nunca levantou a taça em 1974 — imagem IA."
  },

  // 8 - REAL
  {
    img: "img/real/iniesta-2010.jpg",
    type: "real",
    explanation: "Iniesta na final de 2010 — imagem real."
  },

  // 9 - IA
  {
    img: "img/ia/maradona-1982-bandeira.jpg",
    type: "ia",
    explanation: "Maradona com bandeira em 1982 — imagem IA."
  },

  // 10 - REAL
  {
    img: "img/real/gotze-2014.jpg",
    type: "real",
    explanation: "Götze marcando o golo da final de 2014 — imagem real."
  },

  // 11 - IA
  {
    img: "img/ia/torcida-portugal-1986.jpg",
    type: "ia",
    explanation: "Torcida portuguesa em 1986 com bandeiras gigantes — imagem IA."
  },

  // 12 - REAL
  {
    img: "img/real/messi-2022.jpg",
    type: "real",
    explanation: "Messi levantando a taça em 2022 — imagem real."
  }
];

let current = 0;
let score = 0;

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const imageEl = document.getElementById("image");
const feedbackEl = document.getElementById("feedback");
const counterEl = document.getElementById("counter");
const scoreEl = document.getElementById("score");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const answerButtons = document.querySelectorAll(".answer-btn");

startBtn.addEventListener("click", () => {
  startScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
});

answerButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    checkAnswer(btn.dataset.answer);
  });
});

nextBtn.addEventListener("click", () => {
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    showResult();
  }
});

restartBtn.addEventListener("click", () => {
  current = 0;
  score = 0;
  resultScreen.classList.add("hidden");
  quizScreen.classList.remove("hidden");
  loadQuestion();
});

function loadQuestion() {
  const q = questions[current];
  imageEl.src = q.img;
  feedbackEl.textContent = "";
  nextBtn.classList.add("hidden");
  counterEl.textContent = `Imagem ${current + 1} de ${questions.length}`;
}

function checkAnswer(answer) {
  const q = questions[current];
  if (answer === q.type) {
    score++;
    feedbackEl.textContent = "✅ Acertou! " + q.explanation;
  } else {
    feedbackEl.textContent = "❌ Errou. " + q.explanation;
  }
  nextBtn.classList.remove("hidden");
}

function showResult() {
  quizScreen.classList.add("hidden");
  resultScreen.classList.remove("hidden");
  scoreEl.textContent = `Você acertou ${score} de ${questions.length} imagens.`;
}
