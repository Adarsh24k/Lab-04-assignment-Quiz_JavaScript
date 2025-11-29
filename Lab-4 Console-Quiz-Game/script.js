// JavaScript Console Quiz Game 🎮
// Updated with new questions (not boring textbook ones)

const quizQuestions = [
    { question: "Which planet is known as the Red Planet?", answer: "mars" },
    { question: "Who is the CEO of Tesla? (First + Last name)", answer: "elon musk" },
    { question: "What does 'CPU' stand for?", answer: "central processing unit" },
    { question: "Which language is primarily used for Android app development? (Java or Kotlin?)", answer: "kotlin" },
    { question: "What does RAM stand for?", answer: "random access memory" }
];

function runQuiz() {

    let score = 0; // keeps track of correct answers

    for (let i = 0; i < quizQuestions.length; i++) {

        let userAnswer = prompt(quizQuestions[i].question);

        if (userAnswer === null) {
            alert("Quiz exited. Come back when you're ready! 😄");
            return;
        }

        userAnswer = userAnswer.toLowerCase().trim();

        if (userAnswer === quizQuestions[i].answer) {
            score++;
            alert("Correct! 🔥 Nicely done.");
        } else {
            alert(`Wrong ❌\nCorrect Answer: ${quizQuestions[i].answer}`);
        }
    }

    alert(`Quiz Complete! 🎯\nFinal Score: ${score}/${quizQuestions.length}`);
}

runQuiz();