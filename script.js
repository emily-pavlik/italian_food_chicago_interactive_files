
// ==========================================
// QUIZ QUESTIONS
// ==========================================

const questions = [
  // QUESTION 1: ITALIAN HERITAGE
  {
    question: "Do you have Italian heritage?",
    context: "Let's start by learning a little about your connection to Italian culture.",
    score: false,
    answers: [
      { text: "Yes, Italian ancestry.", value: "heritage" },
      { text: "Yes, ancestry from multiple regions.", value: "heritage" },
      { text: "No, but I have connections to Italian culture.", value: "heritage" },
      { text: "No Italian heritage.", value: "heritage" }
    ]
  },

  // QUESTION 2: REGION OF ITALY
  {
    question: "If you have Italian heritage, which region of Italy is your family connected to?",
    context: "Italian food traditions can vary across different regions.",
    score: false,
    answers: [
      { text: "Northern Italy", value: "heritage" },
      { text: "Central Italy", value: "heritage" },
      { text: "Southern Italy", value: "heritage" },
      { text: "Multiple regions", value: "heritage" },
      { text: "I'm not sure / Not applicable.", value: "heritage" }
    ]
  },

  // QUESTION 3: DINING EXPERIENCE
  {
    question: "What's your ideal dining experience?",
    context: "Think about the kind of meal you look forward to most.",
    answers: [
      { text: "A casual local spot with something iconic on the menu.", value: "beef" },
      { text: "A lively dinner with plenty of food to share.", value: "pizza" },
      { text: "A cozy restaurant serving comforting, homemade-style meals.", value: "vesuvio" },
      { text: "A spontaneous food adventure somewhere new.", value: "beef" }
    ]
  },

  // QUESTION 4: FLAVORS
  {
    question: "Which flavors are you most drawn to?",
    context: "Everyone has a different idea of the perfect combination.",
    answers: [
      { text: "Bold, savory, and a little spicy.", value: "beef" },
      { text: "Rich, cheesy, and full of flavor.", value: "pizza" },
      { text: "Garlicky, herby, and perfectly seasoned.", value: "vesuvio" },
      { text: "A little bit of everything!", value: "pizza" }
    ]
  },

  // QUESTION 5: MEMORABLE MEALS
  {
    question: "What makes a meal memorable?",
    context: "Think beyond the food itself.",
    answers: [
      { text: "A signature flavor you can't find anywhere else.", value: "beef" },
      { text: "A generous portion that brings everyone together.", value: "pizza" },
      { text: "Comforting ingredients and a satisfying homemade feel.", value: "vesuvio" },
      { text: "A dish with a story and a connection to its city.", value: "beef" }
    ]
  },

  // QUESTION 6: COMFORT FOOD
  {
    question: "Choose your ideal comfort food.",
    context: "Sometimes the simplest meals are the most satisfying.",
    answers: [
      { text: "A warm, savory sandwich packed with flavor.", value: "beef" },
      { text: "A hearty slice of pizza with plenty of cheese.", value: "pizza" },
      { text: "Roasted chicken, golden potatoes, and herbs.", value: "vesuvio" },
      { text: "Something filling, familiar, and delicious.", value: "vesuvio" }
    ]
  }
];


// ==========================================
// QUIZ RESULTS AND RESTAURANT INFORMATION
// ==========================================

const results = {
  beef: {
    title: "You Should Order Chicago Italian Beef!",
    copy:
      "Based on your answers, you should try Chicago Italian Beef! You seem to appreciate bold flavors, local traditions, and the stories behind the food you eat. With tender, seasoned roast beef, savory au jus, and spicy giardiniera, this iconic Chicago sandwich brings together classic Italian-inspired flavors and a distinctly local identity.",

    restaurants: [
      {
        name: "Al's #1 Italian Beef",
        location: "Little Italy",
        address: "1079 W Taylor St",
        reason:
          "Visit the original Taylor Street location for a classic Italian beef. Try it dipped with hot giardiniera."
      },
      {
        name: "Mr. Beef",
        location: "River North",
        address: "666 N Orleans St",
        reason:
          "A no-frills Chicago sandwich institution known for its classic Italian beef."
      },
      {
        name: "Luke's Italian Beef",
        location: "The Loop",
        reason:
          "A Chicago sandwich spot specializing in Italian beef, Italian sausage, and classic Chicago-style sandwiches."
      }
    ]
  },

  pizza: {
    title: "You Should Order Chicago Deep-Dish Pizza!",
    copy:
      "Based on your answers, you should try Chicago Deep-Dish Pizza! You seem to appreciate creative meals, comforting flavors, and experiences that bring people together. With its buttery crust, layers of melted cheese, hearty toppings, and rich tomato sauce, this iconic Chicago specialty brings together familiar Italian-inspired flavors and a distinctly local identity.",

    restaurants: [
      {
        name: "Pizzeria Uno",
        location: "River North",
        address: "29 E Ohio St",
        reason:
          "Visit the restaurant widely credited with introducing Chicago-style deep-dish pizza."
      },
      {
        name: "Pequod's Pizza",
        location: "Lincoln Park",
        address: "2207 N Clybourn Ave",
        reason:
          "Known for its pan-style pizza and signature caramelized cheese crust."
      },
      {
        name: "Lou Malnati's",
        location: "Chicago",
        reason:
          "A Chicago deep-dish staple known for its buttery crust and traditional pizza."
      }
    ]
  },

  vesuvio: {
    title: "You Should Order Chicken Vesuvio!",
    copy:
      "Based on your answers, you should try Chicken Vesuvio! You seem to appreciate comforting meals, familiar ingredients, and the traditions behind the food you eat. With roasted chicken, golden potatoes, garlic, herbs, and white wine, this hearty Chicago specialty brings together classic Italian-inspired flavors and a distinctly local identity.",

    restaurants: [
      {
        name: "La Scarola",
        location: "West Town",
        reason:
          "Known for its Chicken Vesuvio with chicken, potatoes, garlic, white wine, and peas."
      },
      {
        name: "Via Carducci La Sorella",
        location: "West Town",
        reason:
          "Offers Pollo Vesuvio with roasted potatoes, peas, garlic, and rosemary."
      },
      {
        name: "The Village",
        location: "River North",
        reason:
          "A historic Italian-American restaurant serving traditional dishes, including Chicken Vesuvio."
      }
    ]
  }
};


// ==========================================
// QUIZ VARIABLES
// ==========================================

let currentQuestion = 0;
let selectedAnswers = new Array(questions.length).fill(null);


// ==========================================
// HTML ELEMENT REFERENCES
// ==========================================

const questionCard = document.getElementById("question-card");
const resultCard = document.getElementById("result-card");

const questionCount = document.getElementById("question-count");
const questionKicker = document.getElementById("question-kicker");
const questionHeading = document.getElementById("question-heading");
const questionContext = document.getElementById("question-context");
const answerGrid = document.getElementById("answer-grid");

const progressBar = document.getElementById("progress-bar");
const progressFill = document.getElementById("progress-fill");

const backButton = document.getElementById("back-button");
const nextButton = document.getElementById("next-button");
const restartButton = document.getElementById("restart-button");

const selectionHint = document.getElementById("selection-hint");

const resultTitle = document.getElementById("result-title");
const resultCopy = document.getElementById("result-copy");

// This container displays the restaurant cards.
const restaurantList = document.getElementById("restaurant-list");


// ==========================================
// DISPLAY QUIZ QUESTIONS
// ==========================================

function displayQuestion() {
  const question = questions[currentQuestion];

  questionCount.textContent =
    `Question ${currentQuestion + 1} of ${questions.length}`;

  questionKicker.textContent =
    `QUESTION ${currentQuestion + 1}`;

  questionHeading.textContent = question.question;
  questionContext.textContent = question.context;

  progressFill.style.width =
    `${((currentQuestion + 1) / questions.length) * 100}%`;

  progressBar.setAttribute(
    "aria-valuenow",
    currentQuestion + 1
  );

  answerGrid.innerHTML = "";

  question.answers.forEach((answer, index) => {
    const answerLabel = document.createElement("label");
    answerLabel.className = "answer-option";

    const radioInput = document.createElement("input");
    radioInput.type = "radio";
    radioInput.name = "quiz-answer";
    radioInput.value = answer.value;

    const radioMark = document.createElement("span");
    radioMark.className = "radio-mark";

    const answerText = document.createElement("span");
    answerText.className = "answer-text";
    answerText.textContent = answer.text;

    // Keep previously selected answers visible
    // when someone navigates backward.
    if (selectedAnswers[currentQuestion] === index) {
      radioInput.checked = true;
      answerLabel.classList.add("selected");
    }

    radioInput.addEventListener("change", () => {
      selectedAnswers[currentQuestion] = index;

      document
        .querySelectorAll(".answer-option")
        .forEach((option) => {
          option.classList.remove("selected");
        });

      answerLabel.classList.add("selected");

      nextButton.disabled = false;
      selectionHint.textContent = "";
    });

    answerLabel.appendChild(radioInput);
    answerLabel.appendChild(radioMark);
    answerLabel.appendChild(answerText);

    answerGrid.appendChild(answerLabel);
  });

  backButton.disabled = currentQuestion === 0;

  nextButton.disabled =
    selectedAnswers[currentQuestion] === null;

  nextButton.textContent =
    currentQuestion === questions.length - 1
      ? "See My Result →"
      : "Next →";
}


// ==========================================
// CALCULATE QUIZ RESULT
// ==========================================

function calculateResult() {
  const scores = {
    beef: 0,
    pizza: 0,
    vesuvio: 0
  };

  selectedAnswers.forEach((answerIndex, questionIndex) => {

    // Heritage questions are saved but do not
    // count toward the final food recommendation.
    if (questions[questionIndex].score === false) {
      return;
    }

    if (answerIndex !== null) {
      const answer = questions[questionIndex].answers[answerIndex];
      scores[answer.value]++;
    }
  });

  const highestScore = Math.max(...Object.values(scores));

  const tiedResults = Object.keys(scores).filter(
    (key) => scores[key] === highestScore
  );

  // If there is a tie, use the most recent food-related
  // answer that belongs to one of the tied categories.
  if (tiedResults.length > 1) {
    for (let i = selectedAnswers.length - 1; i >= 0; i--) {

      // Skip the two Italian heritage questions.
      if (questions[i].score === false) {
        continue;
      }

      const answerIndex = selectedAnswers[i];

      if (answerIndex !== null) {
        const answer = questions[i].answers[answerIndex];

        if (tiedResults.includes(answer.value)) {
          return answer.value;
        }
      }
    }
  }

  return tiedResults[0];
}


// ==========================================
// DISPLAY RESTAURANT RECOMMENDATIONS
// ==========================================

function displayRestaurants(restaurants) {
  // Clear any previous restaurant cards.
  restaurantList.innerHTML = "";

  restaurants.forEach((restaurant) => {
    const restaurantCard = document.createElement("div");
    restaurantCard.className = "restaurant-card";

    const restaurantName = document.createElement("h4");
    restaurantName.textContent = restaurant.name;

    const restaurantLocation = document.createElement("p");
    restaurantLocation.className = "restaurant-location";

    const locationDetails = [
      restaurant.location,
      restaurant.address
    ].filter(Boolean);

    restaurantLocation.textContent = locationDetails.join(" • ");

    const restaurantDescription = document.createElement("p");
    restaurantDescription.className = "restaurant-description";
    restaurantDescription.textContent = restaurant.reason;

    restaurantCard.appendChild(restaurantName);

    if (locationDetails.length > 0) {
      restaurantCard.appendChild(restaurantLocation);
    }

    restaurantCard.appendChild(restaurantDescription);

    restaurantList.appendChild(restaurantCard);
  });
}


// ==========================================
// DISPLAY FINAL RESULTS
// ==========================================

function displayResults() {
  const resultKey = calculateResult();
  const result = results[resultKey];

  questionCard.hidden = true;
  resultCard.hidden = false;

  resultTitle.textContent = result.title;
  resultCopy.textContent = result.copy;

  // Display the restaurant recommendations.
  displayRestaurants(result.restaurants);

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}


// ==========================================
// NEXT BUTTON
// ==========================================

nextButton.addEventListener("click", () => {
  if (selectedAnswers[currentQuestion] === null) {
    selectionHint.textContent =
      "Please select an answer before continuing.";
    return;
  }

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    displayQuestion();
  } else {
    displayResults();
  }
});


// ==========================================
// BACK BUTTON
// ==========================================

backButton.addEventListener("click", () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    displayQuestion();
  }
});


// ==========================================
// RESTART QUIZ
// ==========================================

restartButton.addEventListener("click", () => {
  currentQuestion = 0;

  selectedAnswers = new Array(questions.length).fill(null);

  resultCard.hidden = true;
  questionCard.hidden = false;

  restaurantList.innerHTML = "";

  progressFill.style.width = "0%";

  selectionHint.textContent = "";

  displayQuestion();

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// ==========================================
// START QUIZ
// ==========================================

displayQuestion();
