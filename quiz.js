// JavaScript Quiz Game (run in the browser console)

// Array of question objects
const quizQuestions = [
  { question: "What is the capital of India?", answer: "New Delhi" },
  { question: "who is known as missile man of india?", answer: "Dr. A. P. J. Abdul Kalam" },
  { question: "What is 9 - 7?", answer: "2" },
  { question: "how many bones are present in human body?", answer: " 206" },
  { question: "Which language adds interactivity to web pages?", answer: "JavaScript" },
  { question: "What does RAM stand for?", answer: "Random Access Memory" },
  { question: "How many bits are there in one byte?", answer: "8" }
];

// Function that holds all the quiz logic
function runQuiz() {
  let score = 0; // number of correct answers

  for (let i = 0; i < quizQuestions.length; i++) {
    const userAnswer = prompt(quizQuestions[i].question);

    // prompt() returns null on Cancel, so use "" in that case
    const cleanAnswer = (userAnswer || "").trim().toLowerCase();
    const correctAnswer = quizQuestions[i].answer.trim().toLowerCase();

    if (cleanAnswer === correctAnswer) {
      score++;
      alert("Correct!");
    } else {
      alert(`Wrong! The correct answer is: ${quizQuestions[i].answer}`);
    }
  }

  // Score-based message
  let message;
  if (score === quizQuestions.length) {
    message = "Excellent! Perfect score.";
  } else if (score >= quizQuestions.length / 2) {
    message = "Good job! Keep practising.";
  } else {
    message = "Keep learning and try again.";
  }

  alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}.\n${message}`);

  // Restart option
  if (confirm("Do you want to play again?")) {
    runQuiz();
  }
}

runQuiz();
