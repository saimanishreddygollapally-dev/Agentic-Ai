// Quiz Logic Script

// Define the quiz questions (science related)
const questions = [
  {
    question: "What is the chemical formula for water?",
    options: ["H2O", "CO2", "NaCl", "O2"],
    correctIndex: 0,
  },
  {
    question: "Which planet has the most moons?",
    options: ["Mars", "Jupiter", "Saturn", "Uranus"],
    correctIndex: 2, // Saturn has 82 known moons (as of recent data)
  },
  {
    question: "What gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Helium"],
    correctIndex: 2,
  },
  {
    question: "What part of the cell contains genetic material?",
    options: ["Mitochondria", "Nucleus", "Ribosome", "Golgi apparatus"],
    correctIndex: 1,
  },
  {
    question: "What is the hardest natural substance on Earth?",
    options: ["Gold", "Iron", "Diamond", "Quartz"],
    correctIndex: 2,
  },
];

// State variables
let currentQuestionIndex = 0;
let score = 0;

// Utility functions for showing/hiding elements using the .hidden class
function showElement(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove("hidden");
}

function hideElement(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add("hidden");
}

// Initialize the quiz
function initQuiz() {
  currentQuestionIndex = 0;
  score = 0;

  // Reset UI elements using .hidden class
  hideElement("result-container");
  showElement("question-container");
  showElement("score-container");
  hideElement("feedback");

  // Reset score display
  const scoreValue = document.getElementById("score-value");
  if (scoreValue) scoreValue.innerText = `${score}`;

  renderQuestion();
}

// Render the current question
function renderQuestion() {
  const questionObj = questions[currentQuestionIndex];
  const questionText = document.getElementById("question-text");
  if (questionText) questionText.innerText = questionObj.question;

  const answerList = document.getElementById("answer-list");
  if (!answerList) return;

  // Clear previous answers
  answerList.innerHTML = "";

  // Populate answer options
  questionObj.options.forEach((option, idx) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.innerText = option;
    button.dataset.index = idx;
    button.disabled = false;
    button.classList.remove("correct", "incorrect");
    button.addEventListener("click", handleAnswerSelection);
    li.appendChild(button);
    answerList.appendChild(li);
  });

  // Ensure feedback is hidden for the new question
  hideElement("feedback");
}

// Handle answer selection
function handleAnswerSelection(event) {
  const selectedBtn = event.target;
  const selectedIdx = Number(selectedBtn.dataset.index);
  const questionObj = questions[currentQuestionIndex];

  // Disable all answer buttons
  const answerButtons = document.querySelectorAll("#answer-list button");
  answerButtons.forEach((btn) => (btn.disabled = true));

  const feedback = document.getElementById("feedback");

  if (selectedIdx === questionObj.correctIndex) {
    selectedBtn.classList.add("correct");
    if (feedback) {
      feedback.innerText = "Correct!";
      showElement("feedback");
    }
    score++;
  } else {
    selectedBtn.classList.add("incorrect");
    // Highlight the correct answer as well
    answerButtons.forEach((btn) => {
      if (Number(btn.dataset.index) === questionObj.correctIndex) {
        btn.classList.add("correct");
      }
    });
    if (feedback) {
      const correctAnswer = questionObj.options[questionObj.correctIndex];
      feedback.innerText = `Incorrect! The correct answer was "${correctAnswer}".`;
      showElement("feedback");
    }
  }

  // Update score display
  const scoreValue = document.getElementById("score-value");
  if (scoreValue) scoreValue.innerText = `${score}`;

  // Move to next question after a short delay
  setTimeout(nextQuestion, 1500);
}

// Advance to the next question or finish
function nextQuestion() {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
}

// Show final result
function showResult() {
  hideElement("question-container");
  hideElement("score-container");
  showElement("result-container");

  const resultTitle = document.getElementById("result-title");
  if (resultTitle) {
    resultTitle.innerText = `You scored ${score} out of ${questions.length}!`;
  }
}

// Set up event listeners after DOM is ready
document.addEventListener("DOMContentLoaded", () => {
  const restartBtn = document.getElementById("restart-btn");
  if (restartBtn) restartBtn.addEventListener("click", initQuiz);

  // Start the quiz automatically
  initQuiz();
});

// Export functions for testing
window.quiz = {
  initQuiz,
  renderQuestion,
  handleAnswerSelection,
};
