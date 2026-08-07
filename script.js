/* ========================================
   TRISAR QUIZ - JAVASCRIPT
======================================== */

const questions = [
    {
        question: "What is the capital of India?",
        options: ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
        answer: 1
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Earth", "Venus", "Mars", "Jupiter"],
        answer: 2
    },
    {
        question: "What is 15 × 4?",
        options: ["45", "50", "60", "75"],
        answer: 2
    },
    {
        question: "Which language is mainly used to structure a web page?",
        options: ["HTML", "Python", "C++", "Java"],
        answer: 0
    },
    {
        question: "How many continents are there in the world?",
        options: ["5", "6", "7", "8"],
        answer: 2
    },
    {
        question: "Which is the largest ocean on Earth?",
        options: [
            "Atlantic Ocean",
            "Indian Ocean",
            "Arctic Ocean",
            "Pacific Ocean"
        ],
        answer: 3
    },
    {
        question: "What does CPU stand for?",
        options: [
            "Central Processing Unit",
            "Computer Personal Unit",
            "Central Program Utility",
            "Control Processing User"
        ],
        answer: 0
    },
    {
        question: "Which gas do plants mainly absorb from the atmosphere?",
        options: [
            "Oxygen",
            "Carbon Dioxide",
            "Nitrogen",
            "Hydrogen"
        ],
        answer: 1
    },
    {
        question: "What is the square root of 144?",
        options: ["10", "11", "12", "14"],
        answer: 2
    },
    {
        question: "Which is the fastest land animal?",
        options: ["Lion", "Tiger", "Cheetah", "Horse"],
        answer: 2
    },
    {
        question: "Which device is used to type text into a computer?",
        options: ["Monitor", "Keyboard", "Speaker", "Printer"],
        answer: 1
    },
    {
        question: "How many days are there in a leap year?",
        options: ["365", "366", "364", "360"],
        answer: 1
    },
    {
        question: "Which is the smallest prime number?",
        options: ["0", "1", "2", "3"],
        answer: 2
    },
    {
        question: "Which organ pumps blood throughout the human body?",
        options: ["Brain", "Lungs", "Heart", "Kidney"],
        answer: 2
    },
    {
        question: "Which country is famous for the Eiffel Tower?",
        options: ["Italy", "France", "Germany", "Spain"],
        answer: 1
    },
    {
        question: "What is the value of 100 ÷ 4?",
        options: ["20", "25", "30", "40"],
        answer: 1
    },
    {
        question: "Which of these is a programming language?",
        options: ["HTML", "CSS", "JavaScript", "Photoshop"],
        answer: 2
    },
    {
        question: "Which planet is closest to the Sun?",
        options: ["Earth", "Mars", "Mercury", "Venus"],
        answer: 2
    },
    {
        question: "How many sides does a triangle have?",
        options: ["2", "3", "4", "5"],
        answer: 1
    },
    {
        question: "Which is the largest mammal in the world?",
        options: [
            "Elephant",
            "Blue Whale",
            "Giraffe",
            "Hippopotamus"
        ],
        answer: 1
    }
];


/* ========================================
   VARIABLES
======================================== */

let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let wrongAnswers = 0;

let selectedAnswer = null;

let timeLeft = 600; // 10 minutes
let timerInterval;


/* ========================================
   ELEMENTS
======================================== */

const homeScreen = document.getElementById("home-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");

const questionNumber = document.getElementById("question-number");
const currentMarks = document.getElementById("current-marks");

const progress = document.getElementById("progress");

const timerElement = document.getElementById("timer");

const finalScore = document.getElementById("final-score");
const correctCount = document.getElementById("correct-count");
const wrongCount = document.getElementById("wrong-count");
const percentage = document.getElementById("percentage");

const resultMessage = document.getElementById("result-message");

const restartBtn = document.getElementById("restart-btn");
const homeBtn = document.getElementById("home-btn");


/* ========================================
   START QUIZ
======================================== */

startBtn.addEventListener("click", startQuiz);

function startQuiz() {

    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    wrongAnswers = 0;
    selectedAnswer = null;

    timeLeft = 600;

    homeScreen.classList.remove("active");
    resultScreen.classList.remove("active");

    quizScreen.classList.add("active");

    startTimer();

    loadQuestion();
}


/* ========================================
   LOAD QUESTION
======================================== */

function loadQuestion() {

    selectedAnswer = null;

    const current = questions[currentQuestion];

    questionElement.textContent = current.question;

    questionNumber.textContent = currentQuestion + 1;

    currentMarks.textContent = score;

    progress.style.width =
        `${((currentQuestion + 1) / questions.length) * 100}%`;

    optionsElement.innerHTML = "";

    current.options.forEach((option, index) => {

        const button = document.createElement("button");

        button.className = "option";

        button.innerHTML = `
            <span class="option-letter">
                ${String.fromCharCode(65 + index)}
            </span>

            <span>${option}</span>
        `;

        button.addEventListener("click", () => {

            selectAnswer(index, button);

        });

        optionsElement.appendChild(button);

    });

    if (currentQuestion === questions.length - 1) {

        nextBtn.innerHTML = `
            Finish
            <span>✓</span>
        `;

    } else {

        nextBtn.innerHTML = `
            Next
            <span>→</span>
        `;

    }
}


/* ========================================
   SELECT ANSWER
======================================== */

function selectAnswer(index, button) {

    if (selectedAnswer !== null) {
        return;
    }

    selectedAnswer = index;

    const current = questions[currentQuestion];

    const allOptions =
        document.querySelectorAll(".option");

    allOptions.forEach(option => {

        option.style.pointerEvents = "none";

    });


    /* Correct answer */

    if (index === current.answer) {

        button.classList.add("correct");

        score += 5;

        correctAnswers++;

    }

    /* Wrong answer */

    else {

        button.classList.add("wrong");

        wrongAnswers++;

        allOptions[current.answer].classList.add("correct");

    }

    currentMarks.textContent = score;
}


/* ========================================
   NEXT QUESTION
======================================== */

nextBtn.addEventListener("click", nextQuestion);

function nextQuestion() {

    if (selectedAnswer === null) {

        alert("Please select an answer first!");

        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        finishQuiz();

    }
}


/* ========================================
   TIMER
======================================== */

function startTimer() {

    clearInterval(timerInterval);

    updateTimer();

    timerInterval = setInterval(() => {

        timeLeft--;

        updateTimer();

        if (timeLeft <= 0) {

            clearInterval(timerInterval);

            finishQuiz();

        }

    }, 1000);
}


/* ========================================
   UPDATE TIMER
======================================== */

function updateTimer() {

    const minutes =
        Math.floor(timeLeft / 60);

    const seconds =
        timeLeft % 60;

    timerElement.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}


/* ========================================
   FINISH QUIZ
======================================== */

function finishQuiz() {

    clearInterval(timerInterval);

    quizScreen.classList.remove("active");

    resultScreen.classList.add("active");

    const percent =
        Math.round((score / 100) * 100);

    finalScore.textContent = score;

    correctCount.textContent = correctAnswers;

    wrongCount.textContent =
        questions.length - correctAnswers;

    percentage.textContent =
        `${percent}%`;

    setResultMessage(percent);
}


/* ========================================
   RESULT MESSAGE
======================================== */

function setResultMessage(percent) {

    if (percent >= 90) {

        resultMessage.textContent =
            "🏆 Outstanding! You're a Quiz Master!";

    }

    else if (percent >= 75) {

        resultMessage.textContent =
            "🎉 Excellent Work!";

    }

    else if (percent >= 60) {

        resultMessage.textContent =
            "👏 Great Job! Keep Learning!";

    }

    else if (percent >= 40) {

        resultMessage.textContent =
            "💪 Good Try! You Can Do Better!";

    }

    else {

        resultMessage.textContent =
            "📚 Keep Practicing & Try Again!";

    }
}


/* ========================================
   RESTART QUIZ
======================================== */

restartBtn.addEventListener("click", () => {

    resultScreen.classList.remove("active");

    quizScreen.classList.add("active");

    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    wrongAnswers = 0;

    timeLeft = 600;

    startTimer();

    loadQuestion();

});


/* ========================================
   HOME BUTTON
======================================== */

homeBtn.addEventListener("click", () => {

    clearInterval(timerInterval);

    resultScreen.classList.remove("active");

    quizScreen.classList.remove("active");

    homeScreen.classList.add("active");

});