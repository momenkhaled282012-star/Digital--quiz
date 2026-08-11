// ===============================
// RESET - Digital Wellbeing App
// ===============================


// ---------- Navigation ----------

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({
        behavior: "smooth"
    });
}


// ---------- Digital Habit Quiz ----------

const questions = [
    "How often do you check your phone without having a specific reason?",
    "Do you use your phone while studying or doing important tasks?",
    "Do you spend more time online than you originally planned?",
    "Do you sometimes stay awake longer because you are using your phone?",
    "How difficult is it for you to stop scrolling once you start?",
    "Do you immediately check notifications when they appear?",
    "Do you feel distracted when you are away from your phone?"
];

let currentQuestion = 0;
let totalScore = 0;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const questionNumber = document.getElementById("questionNumber");
const quizProgress = document.getElementById("quizProgress");

function loadQuestion() {

    questionElement.textContent = questions[currentQuestion];

    questionNumber.textContent = currentQuestion + 1;

    quizProgress.style.width =
        ((currentQuestion + 1) / questions.length) * 100 + "%";

    answersElement.innerHTML = `
        <button onclick="answerQuestion(0)">Almost never</button>
        <button onclick="answerQuestion(1)">Sometimes</button>
        <button onclick="answerQuestion(2)">Often</button>
        <button onclick="answerQuestion(3)">Very often</button>
    `;
}

function answerQuestion(value) {

    totalScore += value;

    currentQuestion++;

    if (currentQuestion < questions.length) {

        loadQuestion();

    } else {

        showResult();

    }
}


function showResult() {

    const resultSection = document.getElementById("result");

    resultSection.classList.remove("hidden");

    const scoreElement = document.getElementById("score");
    const titleElement = document.getElementById("resultTitle");
    const textElement = document.getElementById("resultText");
    const iconElement = document.getElementById("resultIcon");

    scoreElement.textContent = totalScore;

    if (totalScore <= 7) {

        iconElement.textContent = "🟢";
        titleElement.textContent = "Balanced";
        textElement.textContent =
            "Your digital habits appear relatively balanced. Keep building healthy boundaries.";

    } else if (totalScore <= 14) {

        iconElement.textContent = "🟡";
        titleElement.textContent = "Needs Attention";
        textElement.textContent =
            "You may benefit from setting clearer boundaries around your screen time.";

    } else {

        iconElement.textContent = "🔴";
        titleElement.textContent = "High Distraction";
        textElement.textContent =
            "Your answers suggest that your digital habits may be interfering with your daily routine. Small changes can help.";

    }

    resultSection.scrollIntoView({
        behavior: "smooth"
    });
}


// ---------- Time Calculator ----------

function calculateTime() {

    const input = document.getElementById("hoursInput");

    const hours = Number(input.value);

    if (!hours || hours < 0 || hours > 24) {

        alert("Please enter a number between 0 and 24.");

        return;
    }

    const weekly = hours * 7;
    const monthly = hours * 30;

    document.getElementById("weeklyHours").textContent =
        weekly.toFixed(1);

    document.getElementById("monthlyHours").textContent =
        monthly.toFixed(1);

    const message = document.getElementById("timeMessage");

    if (hours >= 6) {

        message.textContent =
            "That's a significant amount of time. Try reducing your usage gradually.";

    } else if (hours >= 3) {

        message.textContent =
            "A few small changes could give you several extra hours each week.";

    } else {

        message.textContent =
            "Great! Keep focusing on intentional and purposeful internet use.";

    }

    document.getElementById("timeResult")
        .classList.remove("hidden");
}


// ---------- 7 Day Challenge ----------

let completedDays =
    JSON.parse(localStorage.getItem("resetDays")) || [];

function completeDay(day) {

    if (!completedDays.includes(day)) {

        completedDays.push(day);

        localStorage.setItem(
            "resetDays",
            JSON.stringify(completedDays)
        );
    }

    updateChallenge();
}


function updateChallenge() {

    document.querySelectorAll(".day-card")
        .forEach(card => {

            const day =
                Number(card.dataset.day);

            const button =
                card.querySelector("button");

            if (completedDays.includes(day)) {

                card.classList.add("completed");

                button.textContent = "✓ Completed";

            } else {

                card.classList.remove("completed");

                button.textContent = "Complete";
            }

        });

    const count = completedDays.length;

    document.getElementById("completedText")
        .textContent = `${count} / 7`;

    const percentage =
        (count / 7) * 100;

    document.getElementById("challengeProgress")
        .style.width = percentage + "%";


    const achievement =
        document.getElementById("achievement");

    if (count === 0) {

        achievement.textContent =
            "🌱 Start your first day.";

    } else if (count < 3) {

        achievement.textContent =
            "🔥 You're getting started! Keep going.";

    } else if (count < 7) {

        achievement.textContent =
            "🎯 Great progress! You're building a new habit.";

    } else {

        achievement.textContent =
            "🏆 RESET COMPLETE! You finished the 7-Day Challenge!";
    }
}


// ---------- Focus Timer ----------

let timeLeft = 25 * 60;
let timerInterval = null;

const timerElement =
    document.getElementById("timer");

const timerStatus =
    document.getElementById("timerStatus");


function updateTimer() {

    const minutes =
        Math.floor(timeLeft / 60);

    const seconds =
        timeLeft % 60;

    timerElement.textContent =
        `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}


function startTimer() {

    if (timerInterval !== null) {
        return;
    }

    timerStatus.textContent =
        "Focus mode is active. Stay on one task.";

    timerInterval = setInterval(() => {

        if (timeLeft > 0) {

            timeLeft--;

            updateTimer();

        } else {

            clearInterval(timerInterval);

            timerInterval = null;

            timerStatus.textContent =
                "🎉 Focus session completed!";

            alert("Great job! You completed your focus session.");

        }

    }, 1000);
}


function pauseTimer() {

    clearInterval(timerInterval);

    timerInterval = null;

    timerStatus.textContent =
        "Timer paused.";
}


function resetTimer() {

    clearInterval(timerInterval);

    timerInterval = null;

    timeLeft = 25 * 60;

    updateTimer();

    timerStatus.textContent =
        "Ready when you are.";
}


// ---------- Initial Load ----------

loadQuestion();

updateTimer();

updateChallenge();