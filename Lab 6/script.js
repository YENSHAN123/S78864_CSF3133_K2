// 1. Questions Array: Stores the questions, possible options, and the correct answer
const questions = [
    {
        question: "Which HTML tag is used to link an external JavaScript file?",
        options: ["<script>", "<js>", "<javascript>", "<link>"],
        answer: "<script>"
    },
    {
        question: "Which CSS property is used to change the text color of an element?",
        options: ["text-color", "fgcolor", "color", "font-color"],
        answer: "color"
    },
    {
        question: "How do you write 'Hello World' in an alert box in JavaScript?",
        options: [
            "msg('Hello World');",
            "alertBox('Hello World');",
            "msgBox('Hello World');",
            "alert('Hello World');"
        ],
        answer: "alert('Hello World');"
    },
    {
        question: "Which HTML attribute is used to define inline styles?",
        options: ["class", "styles", "style", "font"],
        answer: "style"
    },
    {
        question: "Which method is used to select an element by its ID in JavaScript?",
        options: [
            "document.querySelectorAll()",
            "document.getElementById()",
            "document.getElementsByClass()",
            "document.findId()"
        ],
        answer: "document.getElementById()"
    }
];

// State variables
let shuffledQuestions = [];
let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;
let timerInterval = null;
const TIME_LIMIT = 15; // seconds per question
let timeLeft = TIME_LIMIT;
let isAnswered = false;

// DOM Elements
const questionCounterEl = document.getElementById("question-counter");
const timeLeftEl = document.getElementById("time-left");
const questionTextEl = document.getElementById("question-text");
const optionsContainerEl = document.getElementById("options-container");
const feedbackSectionEl = document.getElementById("feedback-section");
const submitBtn = document.getElementById("submit-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const scoreDisplayEl = document.getElementById("score-display");

// 2. shuffleQuestions(): Randomly shuffles the questions (Fisher-Yates algorithm)
function shuffleQuestions() {
    shuffledQuestions = [...questions];
    for (let i = shuffledQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledQuestions[i], shuffledQuestions[j]] = [shuffledQuestions[j], shuffledQuestions[i]];
    }
}

// 3. startTimer(): Sets a countdown timer for answering each question
function startTimer() {
    clearInterval(timerInterval);
    timeLeft = TIME_LIMIT;
    timeLeftEl.textContent = timeLeft;

    timerInterval = setInterval(() => {
        timeLeft--;
        timeLeftEl.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeUp();
        }
    }, 1000);
}

// Helper when timer reaches 0 before user submits
function handleTimeUp() {
    if (isAnswered) return;
    isAnswered = true;
    submitBtn.disabled = true;

    const currentQ = shuffledQuestions[currentQuestionIndex];
    const buttons = optionsContainerEl.querySelectorAll(".option-btn");

    buttons.forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === currentQ.answer) {
            btn.classList.add("correct");
        }
    });

    feedbackSectionEl.textContent = `Time's up! The correct answer is: ${currentQ.answer}`;
    feedbackSectionEl.className = "feedback incorrect";
    feedbackSectionEl.classList.remove("hidden");

    nextBtn.classList.remove("hidden");
}

// 4. displayQuestion(): Displays the current question and answer options
function displayQuestion() {
    isAnswered = false;
    selectedOption = null;
    submitBtn.disabled = true;
    nextBtn.classList.add("hidden");
    feedbackSectionEl.classList.add("hidden");
    optionsContainerEl.innerHTML = "";

    const currentQ = shuffledQuestions[currentQuestionIndex];
    questionCounterEl.textContent = `Question ${currentQuestionIndex + 1} of ${shuffledQuestions.length}`;
    questionTextEl.textContent = currentQ.question;

    currentQ.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.classList.add("option-btn");

        button.addEventListener("click", () => {
            if (isAnswered) return;
            // Remove 'selected' highlight from other buttons
            document.querySelectorAll(".option-btn").forEach(btn => btn.classList.remove("selected"));
            button.classList.add("selected");
            selectedOption = option;
            submitBtn.disabled = false;
        });

        optionsContainerEl.appendChild(button);
    });
}

// 5. checkAnswer(): Checks whether the selected answer is correct and updates the score
function checkAnswer() {
    if (!selectedOption || isAnswered) return;

    isAnswered = true;
    clearInterval(timerInterval);
    submitBtn.disabled = true;

    const currentQ = shuffledQuestions[currentQuestionIndex];
    const buttons = optionsContainerEl.querySelectorAll(".option-btn");

    buttons.forEach(btn => {
        btn.disabled = true;
        if (btn.textContent === currentQ.answer) {
            btn.classList.add("correct");
        } else if (btn.textContent === selectedOption && selectedOption !== currentQ.answer) {
            btn.classList.add("incorrect");
        }
    });

    if (selectedOption === currentQ.answer) {
        score++;
        feedbackSectionEl.textContent = "Correct! Well done.";
        feedbackSectionEl.className = "feedback correct";
    } else {
        feedbackSectionEl.textContent = `Incorrect! The correct answer is: ${currentQ.answer}`;
        feedbackSectionEl.className = "feedback incorrect";
    }

    feedbackSectionEl.classList.remove("hidden");
    scoreDisplayEl.textContent = `Current Score: ${score} / ${shuffledQuestions.length}`;
    nextBtn.classList.remove("hidden");
}

// 6. nextQuestion(): Moves to the next question, resetting the timer and updating the score
function nextQuestion() {
    currentQuestionIndex++;
    scoreDisplayEl.textContent = `Current Score: ${score} / ${shuffledQuestions.length}`;

    if (currentQuestionIndex < shuffledQuestions.length) {
        displayQuestion();
        startTimer();
    } else {
        finishQuiz();
    }
}

// Helper to display final score in the footer when all questions are completed
function finishQuiz() {
    clearInterval(timerInterval);
    questionCounterEl.textContent = "Quiz Completed!";
    questionTextEl.textContent = "Thank you for completing the quiz.";
    optionsContainerEl.innerHTML = "";
    feedbackSectionEl.classList.add("hidden");
    submitBtn.classList.add("hidden");
    nextBtn.classList.add("hidden");
    restartBtn.classList.remove("hidden");

    scoreDisplayEl.textContent = `Final Score: ${score} out of ${shuffledQuestions.length}`;
}

// 7. startQuiz(): Starts the quiz by shuffling the questions, displaying the first question, and starting the timer
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    submitBtn.classList.remove("hidden");
    restartBtn.classList.add("hidden");
    scoreDisplayEl.textContent = `Current Score: 0 / ${questions.length}`;

    shuffleQuestions();
    displayQuestion();
    startTimer();
}

// Event Listeners
submitBtn.addEventListener("click", checkAnswer);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

// Initialize quiz on page load
startQuiz();