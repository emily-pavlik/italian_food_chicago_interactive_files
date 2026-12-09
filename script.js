
// ==========================================
// QUIZ QUESTIONS
// ==========================================

const questions = [
  {
    question: "What's your ideal dining experience?",
    context: "Think about the kind of meal you look forward to most.",
    answers: [
      {
        text: "A casual local spot with something iconic on the menu.",
        value: "beef"
      },
      {
        text: "A lively dinner with plenty of food to share.",
        value: "pizza"
      },
      {
        text: "A cozy restaurant serving comforting, homemade-style meals.",
        value: "vesuvio"
      },
      {
        text: "A spontaneous food adventure somewhere new.",
        value: "beef"
      }
    ]
  },

  {
    question: "Which flavors are you most drawn to?",
    context: "Everyone has a different idea of the perfect combination.",
    answers: [
      {
        text: "Bold, savory, and a little spicy.",
        value: "beef"
      },
      {
        text: "Rich, cheesy, and full of flavor.",
        value: "pizza"
      },
      {
        text: "Garlicky, herby, and perfectly seasoned.",
        value: "vesuvio"
      },
      {
        text: "A little bit of everything!",
        value: "pizza"
      }
    ]
  },

  {
    question: "You're planning a night out in Chicago. What's the plan?",
    context: "Picture an evening exploring the city's food scene.",
    answers: [
      {
        text: "Find a neighborhood favorite that locals swear by.",
        value: "beef"
      },
      {
        text: "Get a table with friends and order something to share.",
        value: "pizza"
      },
      {
        text: "Enjoy a relaxed dinner at a classic Italian-American restaurant.",
        value: "vesuvio"
      },
      {
        text: "Follow the recommendations and see where the night takes me.",
        value: "beef"
      }
    ]
  },

  {
    question: "What makes a meal memorable?",
    context: "Think beyond the food itself.",
    answers: [
      {
        text: "A signature flavor you can't find anywhere else.",
        value: "beef"
      },
      {
        text: "A generous portion that brings everyone together.",
        value: "pizza"
      },
      {
        text: "Comforting ingredients and a satisfying homemade feel.",
        value: "vesuvio"
      },
      {
        text: "A dish with a story and a connection to its city.",
        value: "beef"
      }
    ]
  },

  {
    question: "Choose your ideal comfort food.",
    context: "Sometimes the simplest meals are the most satisfying.",
    answers: [
      {
        text: "A warm, savory sandwich packed with flavor.",
        value: "beef"
      },
      {
        text: "A hearty slice of pizza with plenty of cheese.",
        value: "pizza"
      },
      {
        text: "Roasted chicken, golden potatoes, and herbs.",
        value: "vesuvio"
      },
      {
        text: "Something filling, familiar, and delicious.",
        value: "vesuvio"
      }
    ]
  },

  {
    question: "What's your approach to trying something new?",
    context: "Your food personality might say more than you think.",
    answers: [
      {
        text: "I'm always looking for bold flavors and local specialties.",
        value: "beef"
      },
      {
        text: "I love trying creative twists on familiar favorites.",
        value: "pizza"
      },
      {
        text: "I gravitate toward traditional dishes with familiar ingredients.",
        value: "vesuvio"
      },
      {
        text: "If it looks delicious, I'm willing to give it a try!",
        value: "pizza"
      }
    ]
  }
];


// ==========================================
// QUIZ RESULTS
// ==========================================

const results = {
  beef: {
    title: "You're Chicago Italian Beef!",

    copy:
      "You appreciate bold flavors, local traditions, and food with a story behind it. Chicago Italian beef is the perfect match for your adventurous side. With tender, seasoned roast beef, flavorful au jus, and the option to add spicy giardiniera, this sandwich delivers the kind of iconic Chicago experience worth trying.",

    note:
      "THE CULTURAL CONNECTION: Italian beef reflects the influence of Chicago's Italian-American immigrant communities, transforming traditional meat preparations into one of the city's most recognizable sandwiches.",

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
    title: "You're Chicago Deep-Dish Pizza!",

    copy:
      "You value creativity, comfort, and experiences that bring people together. Chicago deep-dish pizza is right up your alley. With its buttery crust, layers of melted cheese, hearty toppings, and rich tomato sauce, this iconic pie turns an ordinary meal into a memorable Chicago food experience.",

    note:
      "THE CULTURAL CONNECTION: First introduced in Chicago in 1943, deep-dish pizza demonstrates how Italian-inspired food traditions evolved into something uniquely American and distinctly Chicagoan.",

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

    note:
      "YOUR CHICAGO FOOD STOPS: If Chicken Vesuvio sounds like your kind of meal, check out these three Chicago restaurants known for serving this Italian-American specialty. La Scarola, Via Carducci La Sorella, and The Village are all worth adding to your food list!",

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
// QUIZ STATE
// ==========================================

let currentQuestion = 0;
let selectedAnswers = new Array(questions.length).fill(null);


// ==========================================
// HTML ELEMENTS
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
const resultNote = document.getElementById("result-note");
const restaurantList = document.getElementById("restaurant-list");


// ==========================================
// DISPLAY A QUESTION
// ==========================================

function displayQuestion() {
  const question = questions[currentQuestion];

  questionKicker.textContent = `QUESTION ${currentQuestion + 1}`;
  questionCount.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;

  questionHeading.textContent = question.question;
  questionContext.textContent = question.context;

  // Update progress bar
  const progress = ((currentQuestion + 1) / questions.length) * 100;

  progressFill.style.width = `${progress}%`;
  progressBar.setAttribute("aria-valuenow", currentQuestion + 1);

  // Clear previous answers
  answerGrid.innerHTML = "";

  // Create answer choices
  question.answers.forEach((answer, index) => {
    const label = document.createElement("label");
    label.className = "answer-option";

    const input = document.createElement("input");
    input.type = "radio";
    input.name = "quiz-answer";
    input.value = answer.value;
    input.checked = selectedAnswers[currentQuestion] === index;

    const radioMark = document.createElement("span");
    radioMark.className = "radio-mark";

    const answerText = document.createElement("span");
    answerText.className = "answer-text";
    answerText.textContent = answer.text;

    if (input.checked) {
      label.classList.add("selected");
    }

    input.addEventListener("change", () => {
      selectedAnswers[currentQuestion] = index;

      // Update selected appearance
      document.querySelectorAll(".answer-option").forEach(option => {
        option.classList.remove("selected");
      });

      label.classList.add("selected");

      // Enable next button
      nextButton.disabled = false;

      selectionHint.textContent = "Great choice! Continue when you're ready.";
    });

    label.appendChild(input);
    label.appendChild(radioMark);
    label.appendChild(answerText);

    answerGrid.appendChild(label);
  });

  // Update navigation buttons
  backButton.disabled = currentQuestion === 0;

  nextButton.disabled = selectedAnswers[currentQuestion] === null;

  if (currentQuestion === questions.length - 1) {
    nextButton.textContent = "See My Results →";
  } else {
    nextButton.textContent = "Next →";
  }

  selectionHint.textContent =
    selectedAnswers[currentQuestion] === null
      ? "Select an answer to continue."
      : "Great choice! Continue when you're ready.";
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

  // Count selected answers
  selectedAnswers.forEach((answerIndex, questionIndex) => {
    const selectedAnswer = questions[questionIndex].answers[answerIndex];

    if (selectedAnswer) {
      scores[selectedAnswer.value]++;
    }
  });

  // Find the highest score
  const highestScore = Math.max(
    scores.beef,
    scores.pizza,
    scores.vesuvio
  );

  // Identify tied results
  const tiedResults = Object.keys(scores).filter(
    result => scores[result] === highestScore
  );

  // If there's a tie, use the user's most recent answer
  // among the tied categories as the tie-breaker.
  if (tiedResults.length > 1) {
    for (let i = selectedAnswers.length - 1; i >= 0; i--) {
      const answer = questions[i].answers[selectedAnswers[i]];

      if (tiedResults.includes(answer.value)) {
        return answer.value;
      }
    }
  }

  return tiedResults[0];
}


// ==========================================
// DISPLAY RESULTS
// ==========================================

function displayResults() {
  const winningResult = calculateResult();
  const result = results[winningResult];

  // Hide questionnaire and show results
  questionCard.hidden = true;
  resultCard.hidden = false;

  // Update progress bar
  progressFill.style.width = "100%";
  progressBar.setAttribute("aria-valuenow", questions.length);

  // Fill in result content
  resultTitle.textContent = result.title;
  resultCopy.textContent = result.copy;
  resultNote.textContent = result.note;

  // Clear previous restaurant recommendations
  restaurantList.innerHTML = "";

  // Create restaurant cards
  result.restaurants.forEach(restaurant => {
    const card = document.createElement("div");
    card.className = "restaurant-card";

    const name = document.createElement("h4");
    name.textContent = restaurant.name;

    const location = document.createElement("span");
    location.className = "restaurant-location";

    location.textContent = restaurant.address
      ? `${restaurant.location} · ${restaurant.address}`
      : restaurant.location;

    const description = document.createElement("p");
    description.className = "restaurant-description";
    description.textContent = restaurant.reason;

    card.appendChild(name);
    card.appendChild(location);
    card.appendChild(description);

    restaurantList.appendChild(card);
  });

  // Return the user to the top of the results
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

  // Show questionnaire again
  resultCard.hidden = true;
  questionCard.hidden = false;

  // Reset progress
  progressFill.style.width = `${100 / questions.length}%`;
  progressBar.setAttribute("aria-valuenow", 1);

  // Display first question
  displayQuestion();

  // Return to top
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});


// ==========================================
// START QUIZ
// ==========================================

displayQuestion();
