//The questions, logic, and the state.

// QUESTIONS
const questions = [
  {
    text: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Tool Machine Language",
      "Home Text Markup Language",
      "Hyper Tool Markup Language",
    ],
    answer: 0,
  },
  {
    text: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Styled Sheets",
      "Cascading Style Sheets",
      "Creative Styled Sheets",
    ],
    answer: 2,
  },
  {
    text: "What does JS stand for?",
    options: ["JustScript", "JavaScript", "JavaSource", "JustSource"],
    answer: 1,
  },
  {
    text: "Which of the following is NOT a JavaScript data type?",
    options: ["String", "Number", "Boolean", "Character"],
    answer: 3,
  },
  {
    text: "Which method is used to add an element to the end of an array in JavaScript?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: 0,
  },
  {
    text: "Which of the following is NOT a JavaScript framework/library?",
    options: ["React", "Angular", "Vue", "Django"],
    answer: 3,
  },
  {
    text: "What is the correct syntax for referring to an external script called 'app.js'?",
    options: [
      "<script src='app.js'>",
      "<script href='app.js'>",
      "<script name='app.js'>",
      "<script file='app.js'>",
    ],
    answer: 0,
  },
  {
    text: "Which of the following is NOT a valid JavaScript variable name?",
    options: ["myVariable", "2ndVariable", "_privateVar", "$dollarVar"],
    answer: 1,
  },
  {
    text: "What is the output of the following code: console.log(typeof null);",
    options: ["object", "null", "undefined", "boolean"],
    answer: 0,
  },
  {
    text: "Which of the following is NOT a JavaScript loop?",
    options: ["for", "while", "do...while", "foreach"],
    answer: 3,
  },
];

// STATE
let currentIndex = 0;
let score = 0;
let locked = false;

// LOGIC
export default function startQuiz(ui) {
  currentIndex = 0;
  score = 0;

  ui.start.classList.add("hidden-interface");
  ui.result.classList.add("hidden-interface");
  ui.quiz.classList.remove("hidden-interface");

  render(ui);
}

function render(ui) {
  locked = false;
  const q = questions[currentIndex];

  // ui.question.textContent = q.text;
  // ui.choices.innerHTML = "";

  ui.progress.textContent = `Question ${currentIndex + 1} of ${questions.length}`;

  ui.question.textContent = q.text;
  ui.choices.innerHTML = "";

  q.options.forEach((choice, index) => {
    const div = document.createElement("div");
    div.className = "choice";
    div.textContent = choice;

    div.addEventListener("click", () => selectAnswer(div, index, ui));

    ui.choices.appendChild(div);
  });
}

function selectAnswer(element, index, ui) {
  if (locked) return;
  locked = true;

  const correct = questions[currentIndex].answer;
  const allChoices = document.querySelectorAll(".choice");

  if (index === correct) {
    element.classList.add("correct");
    score++;
  } else {
    element.classList.add("wrong");
    allChoices[correct].classList.add("correct");
  }

  setTimeout(() => {
    currentIndex++;
    currentIndex < questions.length ? render(ui) : showResult(ui);
  }, 900);
}

function showResult(ui) {
  ui.quiz.classList.add("hidden-interface");
  ui.result.classList.remove("hidden-interface");

  ui.score.textContent = `Your Score: ${score} / ${questions.length}`;

  if (score === questions.length) {
    ui.feedback.textContent = `Flawless Victory! \u{1F3C6}`;
  } else {
    ui.feedback.textContent = `Good Effort. Review and Try Again! \u{1F4DA}`;
  }
}

//quizSection.classList.remove("hidden-interface");
