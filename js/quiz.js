
const quizForm = document.getElementById("quiz-form");
const quizResult = document.getElementById("quiz-result");
const quizScore = document.getElementById("quiz-score");
const quizCorrections = document.getElementById("quiz-corrections");
const quizRetry = document.getElementById("quiz-retry");

const correctAnswers = {
    q1: "b",
    q2: "a",
    q3: "b",
    q4: "a",
    q5: "a",
    q6: "b",
    q7: "a",
    q8: "a",
    q9: "a",
    q10: "a"
};

const corrections = {
    fr: [
        "HTML structure une page Web.",
        "CSS définit la présentation d'une page Web.",
        "Une boucle permet de répéter des instructions.",
        "SQL sert à interroger les bases de données relationnelles.",
        "API signifie Application Programming Interface.",
        "DHCP attribue automatiquement les adresses IP.",
        "Linux est un système d'exploitation libre et open source.",
        "Docker permet de créer et gérer des conteneurs.",
        "Le Machine Learning permet aux modèles d'apprendre à partir des données.",
        "Git permet de suivre les versions du code source."
    ],
    en: [
        "HTML structures a Web page.",
        "CSS defines the presentation of a Web page.",
        "A loop repeats instructions.",
        "SQL queries relational databases.",
        "API means Application Programming Interface.",
        "DHCP automatically assigns IP addresses.",
        "Linux is a free and open-source operating system.",
        "Docker is used to create and manage containers.",
        "Machine Learning allows models to learn from data.",
        "Git tracks changes in source code."
    ]
};

quizForm.addEventListener("submit", (event) => {
    event.preventDefault();

    let score = 0;
    const lang = localStorage.getItem("selectedLanguage") || "fr";

    quizCorrections.innerHTML = "";

    Object.keys(correctAnswers).forEach((question, index) => {
        const selected = quizForm.querySelector(
            `input[name="${question}"]:checked`
        );

        const isCorrect = selected &&
            selected.value === correctAnswers[question];

        if (isCorrect) score++;

        const item = document.createElement("p");
        item.className = isCorrect ? "correct-answer" : "wrong-answer";

        const status = isCorrect
            ? (lang === "fr" ? "Correct" : "Correct")
            : (lang === "fr" ? "Incorrect" : "Incorrect");

        item.textContent =
            `${question.toUpperCase()} — ${status} : ${corrections[lang][index]}`;

        quizCorrections.appendChild(item);
    });

    quizScore.textContent = lang === "fr"
        ? `Votre note : ${score} / 10`
        : `Your score: ${score} / 10`;

    quizResult.hidden = false;
    quizResult.scrollIntoView({ behavior: "smooth" });
});

quizRetry.addEventListener("click", () => {
    quizForm.reset();
    quizResult.hidden = true;
    quizForm.scrollIntoView({ behavior: "smooth" });
});
