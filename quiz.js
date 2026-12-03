// Array of questions and answers
const quizQuestions = [
    { question: "Which planet is known as the Red Planet?", answer: "Mars" },
    { question: "What is the decimal value of the binary number 1010?", answer: "10" },
    { question: "Which HTML tag is used to create a hyperlink? (Enter tag name only)", answer: "a" },
    { question: "How many bits are in a byte?", answer: "8" },
    { question: "Which gas do plants absorb from the atmosphere for photosynthesis?", answer: "Carbon dioxide" },
    { question: "What is 15 multiplied by 12?", answer: "180" }
];

// Function to start the quiz
function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let ans = prompt(quizQuestions[i].question);

        if (ans != null) {
            ans = ans.toLowerCase().trim();
        }

        if (ans === quizQuestions[i].answer.toLowerCase()) {
            alert("Correct Answer!");
            score++;
        } else {
            alert("Incorrect! Answer: " + quizQuestions[i].answer);
        }
    }

    alert("Final Score: " + score + "/" + quizQuestions.length);
}

runQuiz();
