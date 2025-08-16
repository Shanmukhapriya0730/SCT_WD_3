const quizData = [
  {
    type: "single",
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    correct: ["Paris"]
  },
  {
    type: "multi",
    question: "Which are JavaScript frameworks?",
    options: ["React", "Vue", "Flask", "Angular"],
    correct: ["React", "Vue", "Angular"]
  },
  {
    type: "text",
    question: "HTML stands for ______.",
    correct: ["HyperText Markup Language"]
  },
  {
    type: "single",
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Venus"],
    correct: ["Mars"]
  },
  {
    type: "multi",
    question: "Select primary colors.",
    options: ["Red", "Green", "Blue", "Yellow"],
    correct: ["Red", "Blue", "Yellow"]
  },
  {
    type: "text",
    question: "CSS is used for ______.",
    correct: ["Styling", "style", "styling web pages"]
  },
  {
    type: "single",
    question: "What is the largest mammal?",
    options: ["Elephant", "Blue Whale", "Hippo", "Giraffe"],
    correct: ["Blue Whale"]
  },
  {
    type: "multi",
    question: "Select programming languages.",
    options: ["HTML", "Python", "Java", "CSS"],
    correct: ["Python", "Java"]
  },
  {
    type: "text",
    question: "JS stands for ______.",
    correct: ["JavaScript"]
  },
  {
    type: "single",
    question: "Which is not a frontend language?",
    options: ["HTML", "CSS", "JavaScript", "Python"],
    correct: ["Python"]
  }
];

let currentQuestion = 0;
let userAnswers = [];
let score = 0;
let timer = 30;
let interval;

const quizContainer = document.getElementById("quiz-container");
const nextBtn = document.getElementById("next-btn");
const resultBox = document.getElementById("result");
const timeDisplay = document.getElementById("time");

function startTimer() {
  timer = 5 * 60;
  timeDisplay.textContent = timer;
  clearInterval(interval);
  interval = setInterval(() => {
    timer--;
    timeDisplay.textContent = timer;
    if (timer <= 0) {
      clearInterval(interval);
      saveAnswer();
      currentQuestion++;
      if (currentQuestion < quizData.length) {
        loadQuestion();
      } else {
        showResults();
      }
    }
  }, 1000);
}

function loadQuestion() {
  const q = quizData[currentQuestion];
  quizContainer.innerHTML = `<div class="question"><h3>Q${currentQuestion + 1}: ${q.question}</h3></div>`;
  const questionDiv = quizContainer.querySelector(".question");

  if (q.type === "single") {
    q.options.forEach(option => {
      questionDiv.innerHTML += `
        <div class="options">
          <label><input type="radio" name="q" value="${option}"> ${option}</label>
        </div>`;
    });
  } else if (q.type === "multi") {
    q.options.forEach(option => {
      questionDiv.innerHTML += `
        <div class="options">
          <label><input type="checkbox" name="q" value="${option}"> ${option}</label>
        </div>`;
    });
  } else if (q.type === "text") {
    questionDiv.innerHTML += `
      <div class="options">
        <input type="text" name="q" placeholder="Type your answer here" />
      </div>`;
  }

  nextBtn.textContent = currentQuestion === quizData.length - 1 ? "Finish" : "Next";
  resultBox.innerHTML = "";
  startTimer();
}

function saveAnswer() {
  const q = quizData[currentQuestion];
  let answer = [];

  if (q.type === "single") {
    const selected = document.querySelector(`input[name="q"]:checked`);
    if (selected) answer.push(selected.value);
  } else if (q.type === "multi") {
    const selected = document.querySelectorAll(`input[name="q"]:checked`);
    answer = Array.from(selected).map(input => input.value);
  } else if (q.type === "text") {
    const input = document.querySelector(`input[name="q"]`);
    if (input) answer.push(input.value.trim());
  }

  userAnswers[currentQuestion] = answer;
}

function showResults() {
  clearInterval(interval);
  quizContainer.innerHTML = "";
  nextBtn.style.display = "none";
  resultBox.innerHTML = "<h2>Results:</h2>";
  score = 0;

  quizData.forEach((q, index) => {
    const userAns = userAnswers[index] || [];
    const isCorrect = 
      userAns.length === q.correct.length &&
      userAns.every(val => q.correct.includes(val));

    if (isCorrect) score++;

    resultBox.innerHTML += `
      <p><strong>Q${index + 1}:</strong> ${q.question}</p>
      <p>${
        isCorrect
          ? `<span class="correct-answer">Correct ✅</span>`
          : `<span class="wrong-answer">Wrong ❌</span><br>
             Correct Answer: <span class="correct-answer">${q.correct.join(', ')}</span>`
      }</p>
      <hr>`;
  });

  resultBox.innerHTML += `<h3>Your Final Score: ${score} / ${quizData.length}</h3>`;
}

nextBtn.addEventListener("click", () => {
  saveAnswer();
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    showResults();
  }
});

// Start
loadQuestion();
