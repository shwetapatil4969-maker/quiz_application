const quizData = [
    {
        question: "Which planet is known as the Red Planet?",
        options: ["Venus", "Mars", "Jupiter", "Saturn"],
        correct: 1
    },
    {
        question: "What is the capital city of Japan?",
        options: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
        correct: 2
    },
    {
        question: "Which programming language is known as the 'language of the web'?",
        options: ["Python", "C++", "JavaScript", "Java"],
        correct: 2
    },
    {
        question: "What does CPU stand for?",
        options: ["Central Process Unit", "Computer Personal Unit", "Central Processing Unit", "Central Processor Unifier"],
        correct: 2
    },
    {
        question: "Which element has the chemical symbol 'O'?",
        options: ["Gold", "Silver", "Oxygen", "Iron"],
        correct: 2
    },
    {
        question: "Who painted the Mona Lisa?",
        options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Claude Monet"],
        correct: 2
    },
    {
        question: "What is the largest ocean on Earth?",
        options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
        correct: 3
    },
    {
        question: "In which year did the Titanic sink?",
        options: ["1912", "1905", "1920", "1898"],
        correct: 0
    },
    {
        question: "What is the smallest prime number?",
        options: ["0", "1", "2", "3"],
        correct: 2
    },
    {
        question: "Which gas do plants absorb from the atmosphere?",
        options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        correct: 2
    }
];

// App State
let currentQuestionIndex = 0;
let score = 0;
let timerInterval;
let timeLeft = 15;
let isAnswered = false;

// DOM Elements
const homeScreen = document.getElementById('home-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');

const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionCounter = document.getElementById('question-counter');
const progressBar = document.getElementById('progress-bar');
const timerDisplay = document.getElementById('timer');

const scoreProgress = document.getElementById('score-progress');
const scoreText = document.getElementById('score-text');
const correctCountDisplay = document.getElementById('correct-count');
const totalQuestionsDisplay = document.getElementById('total-questions');

// Initialize
function init() {
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', nextQuestion);
    restartBtn.addEventListener('click', restartQuiz);
}

function startQuiz() {
    homeScreen.classList.remove('active');
    setTimeout(() => {
        quizScreen.classList.add('active');
        loadQuestion();
    }, 300);
}

function loadQuestion() {
    const currentQuestion = quizData[currentQuestionIndex];
    
    // Reset state
    isAnswered = false;
    nextBtn.disabled = true;
    timeLeft = 15;
    timerDisplay.textContent = `${timeLeft}s`;
    
    // Update UI
    questionText.textContent = currentQuestion.question;
    questionCounter.textContent = `Question ${currentQuestionIndex + 1} of ${quizData.length}`;
    progressBar.style.width = `${((currentQuestionIndex) / quizData.length) * 100}%`;
    
    // Render options
    optionsContainer.innerHTML = '';
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-btn');
        button.addEventListener('click', () => selectOption(index));
        optionsContainer.appendChild(button);
    });

    startTimer();
}

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        timerDisplay.textContent = `${timeLeft}s`;
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            autoHandleTimeout();
        }
    }, 1000);
}

function selectOption(index) {
    if (isAnswered) return;
    
    isAnswered = true;
    clearInterval(timerInterval);
    
    const currentQuestion = quizData[currentQuestionIndex];
    const options = optionsContainer.querySelectorAll('.option-btn');
    
    options.forEach((btn, i) => {
        btn.classList.remove('selected');
        if (i === currentQuestion.correct) {
            btn.classList.add('correct');
        }
        if (i === index && i !== currentQuestion.correct) {
            btn.classList.add('incorrect');
        }
    });

    if (index === currentQuestion.correct) {
        score++;
    }
    
    nextBtn.disabled = false;
}

function autoHandleTimeout() {
    isAnswered = true;
    const currentQuestion = quizData[currentQuestionIndex];
    const options = optionsContainer.querySelectorAll('.option-btn');
    
    options.forEach((btn, i) => {
        if (i === currentQuestion.correct) {
            btn.classList.add('correct');
        } else {
            btn.style.opacity = '0.5';
        }
    });
    
    nextBtn.disabled = false;
}

function nextQuestion() {
    currentQuestionIndex++;
    
    if (currentQuestionIndex < quizData.length) {
        loadQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.classList.remove('active');
    setTimeout(() => {
        resultScreen.classList.add('active');
        
        const percentage = Math.round((score / quizData.length) * 100);
        
        // Animate circular progress
        scoreProgress.style.strokeDasharray = `${percentage}, 100`;
        scoreText.textContent = `${percentage}%`;
        
        correctCountDisplay.textContent = score;
        totalQuestionsDisplay.textContent = quizData.length;
    }, 300);
}

function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultScreen.classList.remove('active');
    setTimeout(() => {
        homeScreen.classList.add('active');
    }, 300);
}

init();
