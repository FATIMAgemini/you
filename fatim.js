
const quizdata = [
  {
    question: "What is JavaScript?",
    options: [
      "Programming Language",
      "Coffee Brand",
      "Cod",
      "Computer Software",
      "Database"
    ],
    answer: "Programming Language"
  },
  {
    question: "Which keyword is used to declare a variable in JavaScript?",
    options: [
      "var",
      "let",
      "const",
      "both var and let",
      "all of the above"
    ],
    answer: "all of the above"
  },
  {
    question: "What does DOM stand for?",
    options: [
      "Document Object Model",
      "Display Object Management",
      "Data Object Model",
      "Digital Output Mode",
      "Document Order Model"
    ],
    answer: "Document Object Model"
  },
  {
    question: "Which operator is used for comparison?",
    options: ["=", "==", "+", "===", "!="],
    answer: "=="
  },
  {
    question: "Which method is used to loop over an array?",
    options: ["forEach()", "loop()", "mapEach()", "map()", "filter()"],
    answer: "forEach()"
  }
];

// DOM setting
const questionEL = document.getElementById("question");
const questionnoEL = document.getElementById("questionno");
const nextbuttonEL = document.getElementById("nextbutton");
const optionEL = document.querySelectorAll(".option");
const resultEL = document.getElementById("result");
const scoreEL = document.getElementById("score");
const emojiEL = document.getElementById("emoji");

// vars
let score = 0;
let currentquestionindex = 0;
let answerselected = false;

// Display current question and options
function showquestion() {
  const currentQuestion = quizdata[currentquestionindex];
  questionnoEL.textContent = `Question ${currentquestionindex + 1} of ${quizdata.length}`;
  questionEL.innerText = currentQuestion.question;

  currentQuestion.options.forEach((opt, index) => {
    optionEL[index].innerText = opt;
    optionEL[index].classList.remove("correct", "incorrect");
    optionEL[index].onclick = () => selectAnswer(optionEL[index]);
  });

  answerselected = false;
  nextbuttonEL.disabled = true;
}

// Handle answer selection
function selectAnswer(option) {
  if (answerselected) return;
  answerselected = true;

  const selectedanswer = option.innerText;
  const correctanswer = quizdata[currentquestionindex].answer;

  if (selectedanswer === correctanswer) {
    option.classList.add("correct");
    score++;
  } else {
    option.classList.add("incorrect");
  }

  // Highlight the correct answer
  optionEL.forEach((op) => {
    if (op.innerText === correctanswer) {
      op.classList.add("correct");
    }
  });

  nextbuttonEL.disabled = false;
}

// Handle next button click
function nexthere() {
  if (currentquestionindex < quizdata.length - 1) {
    currentquestionindex++;
    showquestion();
  } else {
    showresult();
  }
}
nextbuttonEL.addEventListener("click", nexthere);

// Show final result
function showresult() {
  const quizEL = document.getElementById("quiz");
  quizEL.classList.add("hidden");//quiz hide hu rha
  resultEL.classList.remove("hidden");//result showing
  scoreEL.textContent = `${score} out of ${quizdata.length}`;

  // Emoji message
  let emoji = "";
  if (score === quizdata.length) {
    emoji = "🎉 Excellent!";
  } else if (score >= quizdata.length / 2) {
    emoji = "😊 Good job!";
  } else {
    emoji = "😢 Try again!";
  }

  emojiEL.textContent = emoji;
}

// Start the quiz
showquestion();

























































