
const questions = [
  {
    kicker: "CULTURAL BACKGROUND",
    question: "Do you have Italian heritage?",
    context:
      "Italian immigration helped shape the food traditions and cultural identity of communities throughout Chicago. We want to understand the cultural connections represented by participants.",
    answers: [
      {
        text: "Yes, I have Italian ancestry.",
        scores: { beef: 0, pizza: 0, vesuvio: 0 }
      },
      {
        text: "Yes, I have Italian ancestry from multiple regions.",
        scores: { beef: 0, pizza: 0, vesuvio: 0 }
      },
      {
        text: "No, but I have connections to Italian culture.",
        scores: { beef: 0, pizza: 0, vesuvio: 0 }
      },
      {
        text: "No, I do not have Italian heritage.",
        scores: { beef: 0, pizza: 0, vesuvio: 0 }
      },
      {
        text: "I'm not sure.",
        scores: { beef: 0, pizza: 0, vesuvio: 0 }
      }
    ]
  },

  {
    kicker: "REGIONAL IDENTITY",
    question:
      "If you have Italian heritage, which region of Italy is your family connected to?",
    context:
      "Italy's regional cuisines are known for their distinctive ingredients, cooking techniques, and food traditions. Select the region that best represents your family background.",
    answers: [
      {
        text: "Northern Italy (Lombardy, Veneto, Piedmont, etc.)",
        scores: { beef: 0, pizza: 0, vesuvio: 0 }
      },
      {
        text: "Central Italy (Tuscany, Lazio, Umbria, etc.)",
        scores: { beef: 0, pizza: 0, vesuvio: 0 }
      },
      {
        text: "Southern Italy (Campania, Calabria, Sicily, etc.)",
        scores: { beef: 0, pizza: 0, vesuvio: 0 }
      },
      {
        text: "Multiple regions of Italy",
        scores: { beef: 0, pizza: 0, vesuvio: 0 }
      },
      {
        text: "I'm not sure / Not applicable",
        scores: { beef: 0, pizza: 0, vesuvio: 0 }
      }
    ]
  },

  {
    kicker: "CULINARY PREFERENCES",
    question:
      "Which flavors or ingredients do you most associate with Italian cuisine?",
    context:
      "Italian food traditions vary across regions, with ingredients and flavor combinations reflecting local agriculture, geography, and culinary history.",
    answers: [
      {
        text: "Tomatoes, basil, garlic, and rich tomato sauces",
        scores: { beef: 2, pizza: 3, vesuvio: 0 }
      },
      {
        text: "Olive oil, fresh herbs, and Mediterranean vegetables",
        scores: { beef: 0, pizza: 0, vesuvio: 3 }
      },
      {
        text: "Rich cheeses, creamy sauces, and baked dishes",
        scores: { beef: 0, pizza: 3, vesuvio: 1 }
      },
      {
        text: "Roasted meats, savory herbs, and garlic",
        scores: { beef: 3, pizza: 0, vesuvio: 3 }
      }
    ]
  },

  {
    kicker: "FOOD TRADITIONS",
    question:
      "How have Italian food traditions influenced your family meals or eating habits?",
    context:
      "Food is an important way cultural traditions are shared across generations. Consider how Italian cuisine has influenced your personal experiences with food.",
    answers: [
      {
        text: "Homemade pasta and traditional family recipes are common.",
        scores: { beef: 0, pizza: 0, vesuvio: 3 }
      },
      {
        text: "Family gatherings often revolve around shared meals and Italian dishes.",
        scores: { beef: 1, pizza: 2, vesuvio: 2 }
      },
      {
        text: "I frequently enjoy Italian-American restaurants and familiar dishes.",
        scores: { beef: 3, pizza: 2, vesuvio: 1 }
      },
      {
        text: "I enjoy Italian food, but it is not a major part of my traditions.",
        scores: { beef: 1, pizza: 2, vesuvio: 1 }
      }
    ]
  },

  {
    kicker: "CHICAGO FOOD CULTURE",
    question:
      "What most influences your interest in Chicago's Italian-American food scene?",
    context:
      "Chicago's food identity has been shaped by immigration, neighborhood communities, local restaurants, and changing American tastes.",
    answers: [
      {
        text: "Family traditions and cultural heritage",
        scores: { beef: 0, pizza: 0, vesuvio: 3 }
      },
      {
        text: "Chicago's immigrant history and neighborhood food traditions",
        scores: { beef: 3, pizza: 1, vesuvio: 1 }
      },
      {
        text: "Local restaurants and recommendations from others",
        scores: { beef: 2, pizza: 2, vesuvio: 1 }
      },
      {
        text: "Social media, food trends, and popular Chicago dishes",
        scores: { beef: 1, pizza: 3, vesuvio: 0 }
      }
    ]
  },

  {
    kicker: "CULTURAL ADAPTATION",
    question:
      "How do you think Italian cuisine has evolved through its influence on Chicago's food culture?",
    context:
      "As Italian immigrants brought their culinary traditions to the United States, recipes and ingredients evolved through new environments, available resources, and American influences.",
    answers: [
      {
        text: "Traditional Italian recipes and cooking techniques have been preserved.",
        scores: { beef: 0, pizza: 0, vesuvio: 3 }
      },
      {
        text: "Italian dishes have been adapted to reflect American tastes.",
        scores: { beef: 2, pizza: 3, vesuvio: 0 }
      },
      {
        text: "New dishes have emerged by combining Italian traditions with local influences.",
        scores: { beef: 3, pizza: 3, vesuvio: 1 }
      },
      {
        text: "A combination of traditional cooking and cultural adaptation.",
        scores: { beef: 2, pizza: 2, vesuvio: 2 }
      }
    ]
  }
];


// DISH RESULTS

const results = {
  beef: {
    title: "You're Chicago Italian Beef!",
    copy:
      "Your food story reflects the influence of cultural adaptation and Chicago's distinctive neighborhood food traditions. Italian beef represents how immigrant communities helped shape a culinary identity that became uniquely Chicagoan.",
    note:
      "THE CULTURAL CONNECTION: Italian beef reflects the evolution of Italian-inspired cooking through Chicago's local food culture, including its iconic combination of thinly sliced beef, bread, and giardiniera."
  },

  pizza: {
    title: "You're Chicago Deep-Dish Pizza!",
    copy:
      "Your food story reflects creativity, adaptation, and the evolution of Italian-inspired cuisine in America. Deep-dish pizza represents how culinary traditions can transform into something entirely recognizable to a new community.",
    note:
      "THE CULTURAL CONNECTION: Deep-dish pizza became one of Chicago's most recognizable dishes, demonstrating how Italian-inspired food traditions developed their own American identity."
  },

  vesuvio: {
    title: "You're Chicken Vesuvio!",
    copy:
      "Your food story reflects an appreciation for traditional culinary influences, shared meals, and Mediterranean-inspired ingredients. Chicken Vesuvio connects Chicago's Italian-American restaurant culture with flavors and techniques associated with Italian cooking.",
    note:
      "THE CULTURAL CONNECTION: Chicken Vesuvio is a classic Chicago Italian-American restaurant dish, combining chicken, potatoes, garlic, herbs, and white wine."
  }
};


// QUIZ ELEMENTS

const questionCount = document.getElementById("question-count");
const questionHeading = document.getElementById("question-heading");
const questionKicker = document.getElementById("question-kicker");
const questionContext = document.getElementById("question-context");
const answerGrid = document.getElementById("answer-grid");

const nextButton = document.getElementById("next-button");
const backButton = document.getElementById("back-button");
const restartButton = document.getElementById("restart-button");

const progressFill = document.getElementById("progress-fill");
const progressBar = document.getElementById("progress-bar");

const questionCard = document.getElementById("question-card");
const resultCard = document.getElementById("result-card");

const resultTitle = document.getElementById("result-title");
const resultCopy = document.getElementById("result-copy");
const resultNote = document.getElementById("result-note");

const selectionHint = document.getElementById("selection-hint");


// QUIZ STATE

let currentQuestion = 0;
let selectedAnswers = new Array(questions.length).fill(null);


// DISPLAY QUESTION

function displayQuestion() {
  const question = questions[currentQuestion];

  questionCount.textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;

  questionKicker.textContent =
    `QUESTION ${currentQuestion + 1} · ${question.kicker}`;

  questionHeading.textContent = question.question;
  questionContext.textContent = question.context;

  answerGrid.innerHTML = "";

  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "answer-option";
    button.textContent = answer.text;

    button.setAttribute("aria-pressed", "false");

    if (selectedAnswers[currentQuestion] === index) {
      button.classList.add("selected");
      button.setAttribute("aria-pressed", "true");
    }

    button.addEventListener("click", () => {
      selectedAnswers[currentQuestion] = index;

      document.querySelectorAll(".answer-option").forEach(option => {
        option.classList.remove("selected");
        option.setAttribute("aria-pressed", "false");
      });

      button.classList.add("selected");
      button.setAttribute("aria-pressed", "true");

      nextButton.disabled = false;

      selectionHint.textContent =
        "Answer selected! Continue when you're ready.";
    });

    answerGrid.appendChild(button);
  });

  backButton.disabled = currentQuestion === 0;

  nextButton.disabled =
    selectedAnswers[currentQuestion] === null;

  nextButton.textContent =
    currentQuestion === questions.length - 1
      ? "See My Results →"
      : "Next →";

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  progressFill.style.width = `${progress}%`;

  progressBar.setAttribute(
    "aria-valuenow",
    currentQuestion + 1
  );

  selectionHint.textContent =
    selectedAnswers[currentQuestion] === null
      ? "Select the answer that best reflects your experience."
      : "Answer selected! Continue when you're ready.";
}


// CALCULATE RESULTS

function calculateResult() {
  const scores = {
    beef: 0,
    pizza: 0,
    vesuvio: 0
  };

  selectedAnswers.forEach((answerIndex, questionIndex) => {
    const answer = questions[questionIndex].answers[answerIndex];

    scores.beef += answer.scores.beef;
    scores.pizza += answer.scores.pizza;
    scores.vesuvio += answer.scores.vesuvio;
  });

  const highestScore = Math.max(
    scores.beef,
    scores.pizza,
    scores.vesuvio
  );

  const tiedResults = Object.keys(scores).filter(
    dish => scores[dish] === highestScore
  );

  // Randomly select between tied results.
  const winningDish =
    tiedResults[Math.floor(Math.random() * tiedResults.length)];

  return results[winningDish];
}


// DISPLAY RESULTS

function displayResults() {
  const result = calculateResult();

  questionCard.hidden = true;
  resultCard.hidden = false;

  resultTitle.textContent = result.title;
  resultCopy.textContent = result.copy;
  resultNote.textContent = result.note;

  progressFill.style.width = "100%";
  progressBar.setAttribute("aria-valuenow", questions.length);
}


// NEXT BUTTON

nextButton.addEventListener("click", () => {
  if (selectedAnswers[currentQuestion] === null) {
    return;
  }

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    displayQuestion();
  } else {
    displayResults();
  }
});


// BACK BUTTON

backButton.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    displayQuestion();
  }
});


// RESTART BUTTON

restartButton.addEventListener("click", () => {
  currentQuestion = 0;
  selectedAnswers = new Array(questions.length).fill(null);

  resultCard.hidden = true;
  questionCard.hidden = false;

  displayQuestion();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// START QUIZ

displayQuestion();
