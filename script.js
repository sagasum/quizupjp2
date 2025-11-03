const questions = [
  {
    question: "Co oznacza skrót FDM w druku 3D?",
    answers: [
      { text: "Fused Deposition Modeling", correct: true },
      { text: "Fast Design Manufacturing", correct: false },
      { text: "Form Deposition Method", correct: false },
      { text: "Flexible Design Model", correct: false }
    ]
  },
  {
    question: "Jakiego materiału najczęściej używa się w drukarkach FDM?",
    answers: [
      { text: "PLA", correct: true },
      { text: "Nylonu", correct: false },
      { text: "Żywicy", correct: false },
      { text: "Stali", correct: false }
    ]
  },
  {
    question: "Która technologia druku 3D wykorzystuje światło UV do utwardzania żywicy?",
    answers: [
      { text: "SLA", correct: true },
      { text: "FDM", correct: false },
      { text: "SLS", correct: false },
      { text: "DLP", correct: false }
    ]
  },
  {
    question: "Jak nazywa się plik zawierający model 3D przygotowany do druku?",
    answers: [
      { text: ".stl", correct: true },
      { text: ".jpg", correct: false },
      { text: ".obj", correct: false },
      { text: ".gcode", correct: false }
    ]
  },
  {
    question: "Który parametr ma największy wpływ na jakość wydruku?",
    answers: [
      { text: "Wysokość warstwy", correct: true },
      { text: "Kolor filamentu", correct: false },
      { text: "Prędkość chłodzenia", correct: false },
      { text: "Kształt stołu", correct: false }
    ]
  }
];

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const resultEl = document.getElementById("result");
const restartBtn = document.getElementById("restart-btn");

let currentQuestion = 0;
let score = 0;

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  resultEl.classList.add("hidden");
  restartBtn.classList.add("hidden");
  nextBtn.classList.add("hidden");
  showQuestion();
}

function showQuestion() {
  resetState();
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  q.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-btn");
    button.addEventListener("click", () => selectAnswer(answer, button));
    answersEl.appendChild(button);
  });
}

function resetState() {
  nextBtn.classList.add("hidden");
  answersEl.innerHTML = "";
}

function selectAnswer(answer, button) {
  const correct = answer.correct;
  if (correct) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
  }

  Array.from(answersEl.children).forEach(btn => {
    btn.disabled = true;
    if (questions[currentQuestion].answers.find(a => a.text === btn.textContent).correct) {
      btn.classList.add("correct");
    }
  });

  nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  resetState();
  questionEl.textContent = "";
  resultEl.textContent = `Twój wynik: ${score} / ${questions.length}`;
  resultEl.classList.remove("hidden");
  restartBtn.classList.remove("hidden");
}

restartBtn.addEventListener("click", startQuiz);

startQuiz();
