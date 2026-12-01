/*
  FROM ITALY TO CHICAGO — editable dish personality quiz
  ------------------------------------------------------
  Each question has FOUR answer choices. The choices are intentionally indirect:
  they reveal a preference or personality trait without naming or describing a dish.
  Edit the QUESTIONS array to change the prompts and choices.
  Each answer's result must be: italianBeef, deepDish, or chickenVesuvio.
*/

const QUESTIONS = [
  {
    question: "Your ideal day in Chicago suddenly opens up. What’s your move?",
    answers: [
      { text: "Find a lively neighborhood and see where the afternoon takes me.", result: "italianBeef" },
      { text: "Make a plan with friends and turn it into an event.", result: "deepDish" },
      { text: "Take the scenic route and enjoy the little details.", result: "chickenVesuvio" },
      { text: "Keep it spontaneous, but make sure there’s time to unwind.", result: "italianBeef" }
    ]
  },
  {
    question: "When you’re part of a group, which role feels most natural?",
    answers: [
      { text: "The energetic one who gets everyone out the door.", result: "italianBeef" },
      { text: "The planner who brings everyone together.", result: "deepDish" },
      { text: "The thoughtful one who notices what everyone needs.", result: "chickenVesuvio" },
      { text: "The easygoing one who makes any plan more fun.", result: "italianBeef" }
    ]
  },
  {
    question: "Choose the kind of atmosphere you’re most drawn to.",
    answers: [
      { text: "A bustling spot with plenty happening around me.", result: "italianBeef" },
      { text: "A cozy place where everyone can settle in together.", result: "deepDish" },
      { text: "Somewhere warm, welcoming, and full of character.", result: "chickenVesuvio" },
      { text: "A classic neighborhood favorite that feels like a tradition.", result: "chickenVesuvio" }
    ]
  },
  {
    question: "A friend asks you to help make a celebration memorable. What do you contribute?",
    answers: [
      { text: "A bold idea that gets everyone talking.", result: "italianBeef" },
      { text: "A centerpiece that makes the occasion feel extra special.", result: "deepDish" },
      { text: "Small thoughtful touches that make everyone feel included.", result: "chickenVesuvio" },
      { text: "A relaxed attitude that keeps the whole day effortless.", result: "deepDish" }
    ]
  },
  {
    question: "What’s your approach when trying something new?",
    answers: [
      { text: "Jump right in. I’ll figure it out as I go.", result: "italianBeef" },
      { text: "Take my time and enjoy the whole experience.", result: "deepDish" },
      { text: "Look for something familiar with an unexpected twist.", result: "chickenVesuvio" },
      { text: "Ask around, gather opinions, then trust my gut.", result: "chickenVesuvio" }
    ]
  },
  {
    question: "At the end of a busy week, what sounds like the best reset?",
    answers: [
      { text: "A spontaneous outing and a story to tell afterward.", result: "italianBeef" },
      { text: "A night in with good company and no need to rush.", result: "deepDish" },
      { text: "A familiar routine with a few details that make it special.", result: "chickenVesuvio" },
      { text: "A little adventure followed by a comfortable landing.", result: "deepDish" }
    ]
  }
];

const RESULT_CONTENT = {
  italianBeef: {
    title: "You’re Italian Beef!",
    copy: "You’re bold, adaptable, and full of personality. You bring energy wherever you go, appreciate a little spontaneity, and know how to make an ordinary day memorable. You’re unmistakably Chicago: confident, spirited, and always up for the next adventure.",
    note: "Your Chicago dish match is Italian Beef: a local classic with plenty of character."
  },
  deepDish: {
    title: "You’re Deep-Dish Pizza!",
    copy: "You’re generous, social, and love making moments feel like an occasion. You believe the best experiences are worth slowing down for, especially when they’re shared with people you care about. You have a big presence and an even bigger heart.",
    note: "Your Chicago dish match is Deep-Dish Pizza: a memorable centerpiece made for gathering."
  },
  chickenVesuvio: {
    title: "You’re Chicken Vesuvio!",
    copy: "You’re thoughtful, welcoming, and effortlessly classic. You notice the details, value meaningful traditions, and bring a little something special to everything you do. You may not need to be the loudest person in the room to leave a lasting impression.",
    note: "Your Chicago dish match is Chicken Vesuvio: a timeless favorite with understated flair."
  }
};

const answersByQuestion = new Array(QUESTIONS.length).fill(null);
let currentQuestion = 0;

const questionCount = document.getElementById("question-count");
const progressFill = document.getElementById("progress-fill");
const progressTrack = document.querySelector(".progress-track");
const questionCard = document.getElementById("question-card");
const questionKicker = document.getElementById("question-kicker");
const questionHeading = document.getElementById("question-heading");
const questionContext = document.getElementById("question-context");
const answerGrid = document.getElementById("answer-grid");
const backButton = document.getElementById("back-button");
const nextButton = document.getElementById("next-button");
const resultCard = document.getElementById("result-card");

function renderQuestion() {
  const item = QUESTIONS[currentQuestion];
  const selected = answersByQuestion[currentQuestion];

  questionCount.textContent = `Question ${currentQuestion + 1} of ${QUESTIONS.length}`;
  questionKicker.textContent = `QUESTION ${currentQuestion + 1}`;
  questionHeading.textContent = item.question;
  questionContext.textContent = item.context || "";
  progressFill.style.width = `${((currentQuestion + 1) / QUESTIONS.length) * 100}%`;
  progressTrack.setAttribute("aria-valuenow", String(currentQuestion + 1));

  answerGrid.innerHTML = "";
  item.answers.forEach((answer, index) => {
    const label = document.createElement("label");
    label.className = "answer-option";
    if (selected === index) label.classList.add("selected");

    const radio = document.createElement("input");
    radio.type = "radio";
    radio.name = `question-${currentQuestion}`;
    radio.value = String(index);
    radio.checked = selected === index;
    radio.addEventListener("change", () => {
      answersByQuestion[currentQuestion] = index;
      renderQuestion();
    });

    const marker = document.createElement("span");
    marker.className = "radio-mark";
    marker.setAttribute("aria-hidden", "true");

    const text = document.createElement("span");
    text.className = "answer-text";
    text.textContent = answer.text;

    label.append(radio, marker, text);
    answerGrid.appendChild(label);
  });

  backButton.disabled = currentQuestion === 0;
  nextButton.disabled = selected === null;
  nextButton.textContent = currentQuestion === QUESTIONS.length - 1 ? "Reveal my dish →" : "Next →";
  selectionHint.textContent = selected === null ? "Choose an answer to continue." : "Answer selected.";
}

function showResults() {
  const totals = { italianBeef: 0, deepDish: 0, chickenVesuvio: 0 };
  answersByQuestion.forEach((answerIndex, questionIndex) => {
    if (answerIndex !== null) {
      const resultKey = QUESTIONS[questionIndex].answers[answerIndex].result;
      totals[resultKey] += 1;
    }
  });

  // Resolve a tie using the user's most recent answer among the tied outcomes.
  const highestScore = Math.max(...Object.values(totals));
  const tiedResults = Object.keys(totals).filter(key => totals[key] === highestScore);
  let winningDish = tiedResults[0];
  for (let i = answersByQuestion.length - 1; i >= 0; i--) {
    const answerIndex = answersByQuestion[i];
    if (answerIndex !== null) {
      const candidate = QUESTIONS[i].answers[answerIndex].result;
      if (tiedResults.includes(candidate)) {
        winningDish = candidate;
        break;
      }
    }
  }

  const result = RESULT_CONTENT[winningDish];
  document.getElementById("result-title").textContent = result.title;
  document.getElementById("result-copy").textContent = result.copy;
  document.getElementById("result-note").textContent = result.note;

  questionCard.hidden = true;
  resultCard.hidden = false;
  questionCount.textContent = "Dish revealed!";
  progressFill.style.width = "100%";
  progressTrack.setAttribute("aria-valuenow", String(QUESTIONS.length));
}

backButton.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion -= 1;
    renderQuestion();
  }
});

nextButton.addEventListener("click", () => {
  if (answersByQuestion[currentQuestion] === null) return;
  if (currentQuestion < QUESTIONS.length - 1) {
    currentQuestion += 1;
    renderQuestion();
  } else {
    showResults();
  }
});

document.getElementById("restart-button").addEventListener("click", () => {
  answersByQuestion.fill(null);
  currentQuestion = 0;
  resultCard.hidden = true;
  questionCard.hidden = false;
  renderQuestion();
});

renderQuestion();
