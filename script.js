const main = document.querySelector("main");
const startButton = document.getElementById("start-button");

const analyticsMeasurementId = "G-Y9ZDBLWDJD";
const analyticsConsentKey = "seasonFinderAnalyticsConsent";
let analyticsLoaded = false;
let analyticsEnabled = false;
let analyticsPageViewed = false;
let analyticsQuizCompleted = false;

function analyticsAllowedEnvironment() {
  return !window.location.hostname.match(/^(localhost|127(?:\.\d{1,3}){3}|::1)$/) && !navigator.webdriver;
}

function trackAnalyticsEvent(name) {
  if (analyticsEnabled && typeof window.gtag === "function") {
    window.gtag("event", name);
  }
}

function loadAnalytics() {
  if (!analyticsAllowedEnvironment()) return;
  if (analyticsLoaded) {
    analyticsEnabled = true;
    window.gtag("consent", "update", {
      analytics_storage: "granted",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
    return;
  }
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () { window.dataLayer.push(arguments); };
  window.gtag("js", new Date());
  window.gtag("config", analyticsMeasurementId, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  window.gtag("consent", "update", {
    analytics_storage: "granted",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${analyticsMeasurementId}`;
  document.head.appendChild(script);
  analyticsLoaded = true;
  analyticsEnabled = true;
}

function acceptAnalytics() {
  localStorage.setItem(analyticsConsentKey, "accepted");
  document.getElementById("analytics-consent").hidden = true;
  loadAnalytics();
  if (!analyticsPageViewed) {
    trackAnalyticsEvent("page_view");
    analyticsPageViewed = true;
  }
}

function declineAnalytics() {
  localStorage.setItem(analyticsConsentKey, "declined");
  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", {
      analytics_storage: "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }
  analyticsEnabled = false;
  document.getElementById("analytics-consent").hidden = true;
}

function openAnalyticsPreferences(event) {
  event.preventDefault();
  document.getElementById("analytics-consent").hidden = false;
  document.getElementById("accept-analytics").focus();
}

function initializeAnalyticsConsent() {
  if (!analyticsAllowedEnvironment()) return;
  document.getElementById("analytics-preferences-link").addEventListener("click", openAnalyticsPreferences);
  document.getElementById("accept-analytics").addEventListener("click", acceptAnalytics);
  document.getElementById("decline-analytics").addEventListener("click", declineAnalytics);
  const preference = localStorage.getItem(analyticsConsentKey);
  if (preference === "accepted") {
    loadAnalytics();
    trackAnalyticsEvent("page_view");
    analyticsPageViewed = true;
  } else if (!preference) {
    document.getElementById("analytics-consent").hidden = false;
  }
}

initializeAnalyticsConsent();

// ========================================
// EMOTIONAL SEASON DEFINITIONS
// ========================================

const seasons = {
  GROWTH: "The Season of Growth",
  REST: "The Season of Rest",
  REBUILDING: "The Season of Rebuilding",
  TRANSITION: "The Season of Transition",
  SAVOURING: "The Season of Savoring",
};

// ========================================
// QUESTIONNAIRE HELPER FUNCTIONS
// ========================================

function createAnswer(
  id,
  text,
  growth,
  rest,
  rebuilding,
  transition,
  savouring,
) {
  return {
    id: id,
    text: text,
    weights: {
      GROWTH: growth,
      REST: rest,
      REBUILDING: rebuilding,
      TRANSITION: transition,
      SAVOURING: savouring,
    },
  };
}

function createNeutralAnswer() {
  return createAnswer("A06", "None of these quite fit me.", 0, 0, 0, 0, 0);
}

// ========================================
// QUESTIONNAIRE DATA
// Version 1.1
//
// Weight order:
// Growth, Rest, Rebuilding, Transition, Savoring
// ========================================

const questions = [
  // Q001: Unexpected free time
  {
    id: "Q001",
    question:
      "Someone cancels your Saturday plans at the last minute. What would most influence how you spend the newly available time?",
    answers: [
      createAnswer(
        "A01",
        "Something new I've been curious to explore.",
        3,
        0,
        0,
        0,
        0,
      ),
      createAnswer(
        "A02",
        "How much I need a break from my responsibilities.",
        0,
        3,
        0,
        0,
        0,
      ),
      createAnswer(
        "A03",
        "Something meaningful I've fallen out of the habit of doing.",
        0,
        0,
        3,
        0,
        0,
      ),
      createAnswer(
        "A04",
        "Something I've been needing time to think through.",
        0,
        0,
        0,
        3,
        0,
      ),
      createAnswer(
        "A05",
        "Something familiar I already enjoy and can take my time with.",
        0,
        0,
        0,
        0,
        3,
      ),
      createNeutralAnswer(),
    ],
  },

  // Q002: Unfinished tasks
  {
    id: "Q002",
    question:
      "Something has been on your to-do list for several weeks. What is most likely keeping it there?",
    answers: [
      createAnswer(
        "A01",
        "I've become interested in exploring a different opportunity.",
        3,
        0,
        0,
        0,
        0,
      ),
      createAnswer(
        "A02",
        "I haven't had enough energy to give it my attention.",
        0,
        3,
        0,
        0,
        0,
      ),
      createAnswer(
        "A03",
        "An earlier setback has made it difficult to get started again.",
        0,
        0,
        3,
        0,
        0,
      ),
      createAnswer(
        "A04",
        "I'm reconsidering whether it still matters to me.",
        0,
        0,
        0,
        3,
        0,
      ),
      createAnswer(
        "A05",
        "My life feels fulfilling without completing it right now.",
        0,
        0,
        0,
        0,
        3,
      ),
      createNeutralAnswer(),
    ],
  },

  // Q003: Invitations and commitments
  {
    id: "Q003",
    question:
      "Someone invites you to participate in something that sounds interesting. What's your first consideration?",
    answers: [
      createAnswer(
        "A01",
        "Whether it offers something new to learn or experience.",
        3,
        0,
        0,
        0,
        0,
      ),
      createAnswer(
        "A02",
        "Whether accepting would leave me enough time to recover my energy.",
        0,
        3,
        0,
        0,
        0,
      ),
      createAnswer(
        "A03",
        "Whether it could help me reconnect with something I've lost touch with.",
        0,
        0,
        3,
        0,
        0,
      ),
      createAnswer(
        "A04",
        "Whether it fits the direction I want my life to take.",
        0,
        0,
        0,
        3,
        0,
      ),
      createAnswer(
        "A05",
        "Whether it would enrich the life I'm already enjoying.",
        0,
        0,
        0,
        0,
        3,
      ),
      createNeutralAnswer(),
    ],
  },

  // Q004: Relationship with free time
  {
    id: "Q004",
    question:
      "You've finished everything that needs your attention today. What usually happens next?",
    answers: [
      createAnswer(
        "A01",
        "I feel drawn toward something new I'd like to learn or create.",
        3,
        0,
        0,
        0,
        0,
      ),
      createAnswer("A02", "I finally feel able to switch off.", 0, 3, 0, 0, 0),
      createAnswer(
        "A03",
        "I try to reconnect with something I've been neglecting.",
        0,
        0,
        3,
        0,
        0,
      ),
      createAnswer(
        "A04",
        "I find myself reconsidering some of my priorities.",
        0,
        0,
        0,
        3,
        0,
      ),
      createAnswer(
        "A05",
        "I enjoy the remainder of the day without needing anything more from it.",
        0,
        0,
        0,
        0,
        3,
      ),
      createNeutralAnswer(),
    ],
  },

  // Q005: Current life satisfaction
  {
    id: "Q005",
    question:
      "Imagine the next month is much the same as this one. How would you feel about that?",
    answers: [
      createAnswer(
        "A01",
        "I'd be eager to introduce something new.",
        3,
        0,
        0,
        0,
        0,
      ),
      createAnswer(
        "A02",
        "I'd hope some of my responsibilities would ease.",
        0,
        3,
        0,
        0,
        0,
      ),
      createAnswer(
        "A03",
        "I'd hope to regain some stability that I've recently lost.",
        0,
        0,
        3,
        0,
        0,
      ),
      createAnswer(
        "A04",
        "I'd want to understand whether this is still the direction I want.",
        0,
        0,
        0,
        3,
        0,
      ),
      createAnswer(
        "A05",
        "I'd be quite happy to experience more of what I have now.",
        0,
        0,
        0,
        0,
        3,
      ),
      createNeutralAnswer(),
    ],
  },

  // Q006: Disrupted routines
  {
    id: "Q006",
    question:
      "Something unexpected disrupts your usual routine for a week. What would you miss most?",
    answers: [
      createAnswer(
        "A01",
        "The opportunity to explore something I've been excited about.",
        3,
        0,
        0,
        0,
        0,
      ),
      createAnswer(
        "A02",
        "The time I normally have to recover my energy.",
        0,
        3,
        0,
        0,
        0,
      ),
      createAnswer(
        "A03",
        "The stability I've been gradually trying to regain.",
        0,
        0,
        3,
        0,
        0,
      ),
      createAnswer(
        "A04",
        "The space I've been using to work through important decisions.",
        0,
        0,
        0,
        3,
        0,
      ),
      createAnswer(
        "A05",
        "The familiar little moments that make my days enjoyable.",
        0,
        0,
        0,
        0,
        3,
      ),
      createNeutralAnswer(),
    ],
  },

  // Q007: Personal aspirations and comparison
  {
    id: "Q007",
    question:
      "You hear about someone achieving something you once wanted for yourself. What thought is most likely to cross your mind?",
    answers: [
      createAnswer(
        "A01",
        "I'd be curious about what I could learn from their experience.",
        3,
        0,
        0,
        0,
        0,
      ),
      createAnswer(
        "A02",
        "I don't have the energy to pursue something like that right now.",
        0,
        3,
        0,
        0,
        0,
      ),
      createAnswer(
        "A03",
        "Perhaps I could return to something I previously gave up on.",
        0,
        0,
        3,
        0,
        0,
      ),
      createAnswer(
        "A04",
        "I wonder whether I still want that for myself.",
        0,
        0,
        0,
        3,
        0,
      ),
      createAnswer(
        "A05",
        "I'm glad my life has taken its own direction.",
        0,
        0,
        0,
        0,
        3,
      ),
      createNeutralAnswer(),
    ],
  },

  // Q008: Commitments and capacity
  {
    id: "Q008",
    question:
      "You look at your calendar for the next two weeks. What catches your attention first?",
    answers: [
      createAnswer(
        "A01",
        "The opportunities to pursue something I'm excited about.",
        3,
        0,
        0,
        0,
        0,
      ),
      createAnswer(
        "A02",
        "Whether I've left myself enough time to recover.",
        0,
        3,
        0,
        0,
        0,
      ),
      createAnswer(
        "A03",
        "The routines I'm trying to establish again.",
        0,
        0,
        3,
        0,
        0,
      ),
      createAnswer(
        "A04",
        "Whether my commitments still reflect my priorities.",
        0,
        0,
        0,
        3,
        0,
      ),
      createAnswer(
        "A05",
        "The ordinary moments I'm looking forward to enjoying.",
        0,
        0,
        0,
        0,
        3,
      ),
      createNeutralAnswer(),
    ],
  },

  // Q009: Recurring thoughts
  {
    id: "Q009",
    question:
      "When your mind wanders during a quiet walk, what does it tend to return to lately?",
    answers: [
      createAnswer(
        "A01",
        "Things I'd like to experience or create.",
        3,
        0,
        0,
        0,
        0,
      ),
      createAnswer(
        "A02",
        "How I could make my days feel less demanding.",
        0,
        3,
        0,
        0,
        0,
      ),
      createAnswer(
        "A03",
        "How I could move forward after something that didn't go as hoped.",
        0,
        0,
        3,
        0,
        0,
      ),
      createAnswer("A04", "Decisions I haven't quite made yet.", 0, 0, 0, 3, 0),
      createAnswer(
        "A05",
        "Little things I've been enjoying recently.",
        0,
        0,
        0,
        0,
        3,
      ),
      createNeutralAnswer(),
    ],
  },

  // Q010: Everyday fulfillment
  {
    id: "Q010",
    question:
      "At the end of an ordinary Sunday, what would most likely make you feel satisfied?",
    answers: [
      createAnswer(
        "A01",
        "I made progress on something that genuinely interests me.",
        3,
        0,
        0,
        0,
        0,
      ),
      createAnswer(
        "A02",
        "I feel more replenished than I did at the beginning of the day.",
        0,
        3,
        0,
        0,
        0,
      ),
      createAnswer(
        "A03",
        "I took a small step toward getting back on track.",
        0,
        0,
        3,
        0,
        0,
      ),
      createAnswer(
        "A04",
        "Something I've been uncertain about feels a little clearer.",
        0,
        0,
        0,
        3,
        0,
      ),
      createAnswer(
        "A05",
        "I appreciated the day without needing to accomplish anything remarkable.",
        0,
        0,
        0,
        0,
        3,
      ),
      createNeutralAnswer(),
    ],
  },

  // Q011: Relief versus contentment
  {
    id: "Q011",
    question:
      "Imagine you wake up tomorrow with no obligations and nothing urgent requiring your attention. How would you most likely feel?",
    answers: [
      createAnswer(
        "A01",
        "I'd be excited to explore something I've been curious about.",
        3,
        0,
        0,
        0,
        0,
      ),
      createAnswer(
        "A02",
        "I'd feel as though a weight had been lifted.",
        0,
        3,
        0,
        0,
        0,
      ),
      createAnswer(
        "A03",
        "I'd welcome the chance to return to something I've lost touch with.",
        0,
        0,
        3,
        0,
        0,
      ),
      createAnswer(
        "A04",
        "I'd welcome the opportunity to sort through a few thoughts.",
        0,
        0,
        0,
        3,
        0,
      ),
      createAnswer(
        "A05",
        "I'd enjoy it, much like any other good day.",
        0,
        0,
        0,
        0,
        3,
      ),
      createNeutralAnswer(),
    ],
  },

  // Q012: Desired future experience
  {
    id: "Q012",
    question:
      "Imagine that three months from now, you feel genuinely pleased with how life has been going. What would most likely have contributed to that feeling?",
    answers: [
      createAnswer(
        "A01",
        "I've discovered something that genuinely interests me.",
        3,
        0,
        0,
        0,
        0,
      ),
      createAnswer(
        "A02",
        "My days have become more manageable and I feel less depleted.",
        0,
        3,
        0,
        0,
        0,
      ),
      createAnswer(
        "A03",
        "I've found my rhythm again in something that matters to me.",
        0,
        0,
        3,
        0,
        0,
      ),
      createAnswer(
        "A04",
        "Some things that felt uncertain have become clearer.",
        0,
        0,
        0,
        3,
        0,
      ),
      createAnswer(
        "A05",
        "I've become more appreciative of the life I already have.",
        0,
        0,
        0,
        0,
        3,
      ),
      createNeutralAnswer(),
    ],
  },
];

// ========================================
// APPLICATION STATE
// ========================================

let currentQuestion = 0;
let userAnswers = [];
let sessionQuestions = [];

// ========================================
// APPLICATION INITIALIZATION
// ========================================

const validationErrors = validateQuestionnaire(questions);

if (validationErrors.length === 0) {
  console.log("Questionnaire validation passed.");

  startButton.addEventListener("click", startReflection);
} else {
  console.error("Questionnaire validation failed.");

  validationErrors.forEach((error) => {
    console.error(error);
  });

  startButton.disabled = true;

  const errorMessage = document.createElement("p");

  errorMessage.textContent = "The reflection is temporarily unavailable.";

  errorMessage.setAttribute("role", "alert");

  main.appendChild(errorMessage);
}

// ========================================
// ANSWER SHUFFLING
// ========================================

function shuffle(array) {
  const shuffled = [...array];

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));

    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }

  return shuffled;
}

// ========================================
// START REFLECTION
// ========================================

function startReflection() {
  trackAnalyticsEvent("quiz_start");
  currentQuestion = 0;
  userAnswers = [];

  sessionQuestions = questions.map((question) => ({
    ...question,
    answers: [
      ...shuffle(question.answers.filter((answer) => answer.id !== "A06")),
      question.answers.find((answer) => answer.id === "A06"),
    ],
  }));

  showQuestion();
}

// ========================================
// DISPLAY CURRENT QUESTION
// ========================================

function showQuestion() {
  const question = sessionQuestions[currentQuestion];
  const selected = userAnswers[currentQuestion];

  main.innerHTML = `
        <p class="question-counter" role="status" aria-live="polite" aria-atomic="true">
            Question ${currentQuestion + 1} of ${questions.length}
        </p>

        <div class="progress-track">
            <div class="progress-fill"
                style="width: ${((currentQuestion + 1) / questions.length) * 100}%">
            </div>
        </div>

        <h1 tabindex="-1">${question.question}</h1>

        <div class="answers">
            ${question.answers
              .map(
                (answer) => `
                <button
                    class="${selected === answer.id ? "selected" : ""}"
                    data-answer-id="${answer.id}"
                    aria-pressed="${selected === answer.id}">
                    ${answer.text}
                </button>
            `,
              )
              .join("")}
        </div>

        <div class="navigation">
            <button id="back-button"
                ${currentQuestion === 0 ? "disabled" : ""}>
                Back
            </button>

            <button id="next-button"
                ${!selected ? "disabled" : ""}>
                ${
                  currentQuestion === questions.length - 1
                    ? "Discover my season"
                    : "Continue"
                }
            </button>
        </div>
    `;

  main.querySelector("h1").focus({ preventScroll: true });

  document.querySelectorAll(".answers button").forEach((button) => {
    button.addEventListener("click", () => {
      selectAnswer(button.dataset.answerId);
    });
  });

  document
    .getElementById("back-button")
    .addEventListener("click", previousQuestion);

  document
    .getElementById("next-button")
    .addEventListener("click", nextQuestion);

  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "instant",
  });
}

// ========================================
// SELECT ANSWER
// ========================================

function selectAnswer(answerId) {
  userAnswers[currentQuestion] = answerId;

  document.querySelectorAll(".answers button").forEach((button) => {
    const selected = button.dataset.answerId === answerId;

    button.classList.toggle("selected", selected);
    button.setAttribute("aria-pressed", selected);
  });

  document.getElementById("next-button").disabled = false;
}

// ========================================
// NAVIGATION
// ========================================

function nextQuestion() {
  if (!userAnswers[currentQuestion]) return;

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    showResult();
  }
}

function previousQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    showQuestion();
  }
}

// ========================================
// NORMALIZED SCORING ENGINE
// ========================================

function calculateSeasonScores() {
  const seasonKeys = Object.keys(seasons);

  const scores = Object.fromEntries(seasonKeys.map((season) => [season, 0]));

  const maximumScores = Object.fromEntries(
    seasonKeys.map((season) => [season, 0]),
  );

  let substantiveAnswers = 0;
  let neutralAnswers = 0;

  questions.forEach((question, index) => {
    const selectedAnswer = question.answers.find(
      (answer) => answer.id === userAnswers[index],
    );

    if (!selectedAnswer) {
      throw new Error(`Missing or invalid answer for ${question.id}`);
    }

    if (selectedAnswer.id === "A06") {
      neutralAnswers++;
      return;
    }

    substantiveAnswers++;

    seasonKeys.forEach((season) => {
      scores[season] += selectedAnswer.weights[season];

      maximumScores[season] += Math.max(
        ...question.answers.map((answer) => answer.weights[season]),
      );
    });
  });

  const rankedSeasons = seasonKeys
    .map((season) => ({
      season: season,

      name: seasons[season],

      rawScore: scores[season],

      maximumScore: maximumScores[season],

      normalizedScore:
        maximumScores[season] > 0
          ? (scores[season] / maximumScores[season]) * 100
          : null,
    }))
    .sort((a, b) => (b.normalizedScore ?? 0) - (a.normalizedScore ?? 0));

  return {
    totalQuestions: questions.length,
    substantiveAnswers,
    neutralAnswers,
    responseCoverage: (substantiveAnswers / questions.length) * 100,
    rankedSeasons,
  };
}

// ========================================
// RESULT INTERPRETATION ENGINE
// Version 1.1
// ========================================

function interpretSeasonResult(result) {
  const minimumAnswers = 6;
  const overlapThreshold = 1;
  const pointsPerAnswer = 3;

  // RULE 1: Insufficient information

  if (result.substantiveAnswers < minimumAnswers) {
    return {
      type: "INSUFFICIENT",
      title: "A Little More Reflection",
      primarySeason: null,
      secondarySeason: null,
      matchedSeasons: [],
      substantiveAnswers: result.substantiveAnswers,
      responseCoverage: result.responseCoverage,
    };
  }

  // Convert raw scores into answer counts

  const rankedSeasons = result.rankedSeasons
    .map((item) => ({
      ...item,
      answerCount: item.rawScore / pointsPerAnswer,
    }))
    .sort((a, b) => b.answerCount - a.answerCount);

  const highestCount = rankedSeasons[0].answerCount;

  // Identify seasons within one answer of the leader

  const matchedSeasons = rankedSeasons.filter(
    (item) => highestCount - item.answerCount <= overlapThreshold,
  );

  const baseResult = {
    matchedSeasons,
    rankedSeasons,
    substantiveAnswers: result.substantiveAnswers,
    responseCoverage: result.responseCoverage,
  };

  // RULE 2: Distinct season

  if (matchedSeasons.length === 1) {
    return {
      ...baseResult,
      type: "DISTINCT",
      title: matchedSeasons[0].name,
      primarySeason: matchedSeasons[0].season,
      secondarySeason: null,
    };
  }

  // RULE 3: Two overlapping seasons

  if (matchedSeasons.length === 2) {
    const isExactTie =
      matchedSeasons[0].answerCount === matchedSeasons[1].answerCount;

    return {
      ...baseResult,
      type: "OVERLAPPING",
      title: "Two Overlapping Seasons",
      primarySeason: isExactTie ? null : matchedSeasons[0].season,
      secondarySeason: isExactTie ? null : matchedSeasons[1].season,
      isExactTie,
    };
  }

  // RULE 4: Three or more overlapping seasons

  return {
    ...baseResult,
    type: "BETWEEN_SEASONS",
    title: "Between Seasons",
    primarySeason: null,
    secondarySeason: null,
  };
}

// ========================================
// RESULT CONTENT SELECTION
// ========================================

function getResultContent(interpretation) {
  switch (interpretation.type) {
    case "DISTINCT": {
      const content = seasonContent[interpretation.primarySeason];

      if (!content) {
        throw new Error("Unknown emotional season.");
      }

      return {
        ...content,
        type: "DISTINCT",
        seasonNames: [content.name],
      };
    }

    case "OVERLAPPING": {
      const matchedSeasonIds = interpretation.matchedSeasons.map(
        (item) => item.season,
      );

      const key = [...matchedSeasonIds].sort().join("|");

      const content = overlappingContent[key];

      if (!content) {
        throw new Error(`Missing overlapping content: ${key}`);
      }

      const seasonNames = matchedSeasonIds.map((id) => seasonContent[id].name);

      return {
        ...content,
        type: "OVERLAPPING",
        color: "#53664A",
        subtitle: seasonNames.join(" and "),
        seasonNames,
      };
    }

    case "BETWEEN_SEASONS": {
      const seasonDetails = getBetweenSeasonDetails(
        interpretation.matchedSeasons,
      );

      const seasonNames = seasonDetails.map((item) => item.name);

      return {
        ...additionalResultContent.BETWEEN_SEASONS,
        type: "BETWEEN_SEASONS",
        seasonNames,
        seasonDetails,
      };
    }

    case "INSUFFICIENT": {
      return {
        ...additionalResultContent.INSUFFICIENT,
        type: "INSUFFICIENT",
        seasonNames: [],
      };
    }

    default:
      throw new Error(`Unknown result type: ${interpretation.type}`);
  }
}

// ========================================
// CUSTOMER-FACING RESULT PAGE
// ========================================

function showResult() {
  const result = calculateSeasonScores();
  const interpretation = interpretSeasonResult(result);
  const content = getResultContent(interpretation);

  renderResultPage(content);
}

// ========================================
// RESULT PAGE RENDERING
// ========================================

function renderResultPage(content) {
  if (!analyticsQuizCompleted) {
    trackAnalyticsEvent("quiz_complete");
    analyticsQuizCompleted = true;
  }
  const isInsufficient = content.type === "INSUFFICIENT";

  const isOverlapping = content.type === "OVERLAPPING";

  const isBetweenSeasons = content.type === "BETWEEN_SEASONS";

  const recommendations = getProductRecommendations(content);

  const seasonLabels =
    isOverlapping || isBetweenSeasons
      ? `
            <div class="season-labels">
                ${content.seasonNames
                  .map((name) => {
                    const seasonKey = Object.keys(seasons).find(
                      (key) =>
                        key === name.trim().toUpperCase() ||
                        (key === "SAVOURING" &&
                          name.trim().toUpperCase() === "SAVORING"),
                    );

                    const detail = seasonKey
                      ? getBetweenSeasonDetails([{ season: seasonKey }])[0]
                      : null;

                    return `
                        <span
                            class="season-label"
                            style="
                                --detail-color: ${detail?.color || "#53664A"};
                                --detail-background: ${detail?.backgroundColor || "#E9E5DA"};
                            "
                        >
                            ${name}
                        </span>
                    `;
                  })
                  .join("")}
            </div>
        `
      : "";

  const betweenSeasonsSection =
    isBetweenSeasons && Array.isArray(content.seasonDetails)
      ? `
            <section class="between-seasons-section">

                <h2>The seasons present in your answers</h2>

                <div class="season-details">

                    ${content.seasonDetails
                      .map(
                        (item) => `
                        <div
                            class="season-detail"
                            style="
                                --detail-color: ${item.color};
                                --detail-background: ${item.backgroundColor};
                            "
                        >
                            <h3>${item.name}</h3>
                            <p>${item.summary}</p>
                        </div>
                    `,
                      )
                      .join("")}

                </div>

                <h2>Something to reflect on</h2>

                <p class="reflection-instruction">
                    Choose the question that feels most
                    relevant to you today.
                    You don't need to answer them all.
                </p>

                <div class="personalized-reflections">

                    ${content.seasonDetails
                      .map(
                        (item) => `
                        <div
                            class="personalized-reflection"
                            style="
                                --detail-color: ${item.color};
                                --detail-background: ${item.backgroundColor};
                            "
                        >
                            <h3>${item.name}</h3>
                            <p>${item.reflection}</p>
                        </div>
                    `,
                      )
                      .join("")}

                </div>

            </section>
        `
      : "";

  const insightSection = content.insight
    ? `
            <section class="result-section">
                <h2>A thought to carry with you</h2>
                <p>${content.insight}</p>
            </section>
        `
    : "";

  const recommendationSection =
    recommendations.length > 0
      ? `
        <section class="workbook-recommendation">

            <p class="section-eyebrow">
                Optional companions
            </p>

            <h2>Continue your reflection</h2>

            <p>Explore these resources at your own pace.</p>

            <div class="recommendation-list">

                ${recommendations
                  .map(
                    (recommendation) => `
                    <article class="recommendation-item
                        ${
                          recommendation.isSeasonal ? "seasonal-companion" : ""
                        }">

                        ${
                          recommendation.isSeasonal
                            ? `
                            <p class="section-eyebrow">
                                Seasonal companion
                            </p>
                        `
                            : ""
                        }

                        <div class="companion-content">

                            <a
                                class="companion-cover"
                                href="${recommendation.url}"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <img
                                    src="${productCovers[recommendation.id]}"
                                    alt="${recommendation.title} cover"
                                    loading="lazy"
                                >
                            </a>

                            <div class="companion-details">

                                <h3>${recommendation.title}</h3>

                                <p class="workbook-format">
                                    ${recommendation.format}
                                </p>

                                <p>
                                    ${recommendation.description}
                                </p>

                                <a
                                    class="workbook-link"
                                    href="${recommendation.url}"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                >
                                    ${recommendation.cta}
                                </a>

                            </div>

                        </div>

                    </article>
                `,
                  )
                  .join("")}

            </div>

        </section>
    `
      : "";

  main.innerHTML = `

        <article
            class="result-page"
            style="--season-color: ${content.color}"
        >

            <div class="season-result-block">

    <header class="result-header">

                <p class="section-eyebrow">
                    ${
                      isInsufficient
                        ? "Your reflection"
                        : isOverlapping
                          ? "Two overlapping seasons"
                          : isBetweenSeasons
                            ? "Your emotional seasons"
                            : "Your emotional season"
                    }
                </p>

                <h1 tabindex="-1">
                    ${content.title}
                </h1>

                ${
                  !isOverlapping
                    ? `
                            <p class="result-subtitle">
                                ${content.subtitle}
                            </p>
                        `
                    : ""
                }

                ${seasonLabels}

            </header>

            <section class="result-description">

                ${content.description
                  .map(
                    (paragraph) => `
                    <p>${paragraph}</p>
                `,
                  )
                  .join("")}

            </section>

${insightSection}

${
  isBetweenSeasons
    ? betweenSeasonsSection
    : `
        <section class="result-section reflection-section">

            <h2>Take a moment with this</h2>

            <p class="reflection-question">
                ${content.reflection}
            </p>

        </section>
    `
}

            <section class="result-section action-section">

                <h2>A gentle next step</h2>

                <p>${content.action}</p>

            </section>

            <aside class="season-reminder">

                <p>${content.reminder}</p>

            </aside>

            <div class="result-navigation">

                <button
                    type="button"
                    id="restart-button"
                    class="primary-button"
                >
                    Reflect again
                </button>

            </div>

<footer class="result-disclaimer">

    <p>${reflectionDisclaimer}</p>

</footer>

</div>

${recommendationSection}

</article>
    `;

  document
    .getElementById("restart-button")
    .addEventListener("click", () => {
      trackAnalyticsEvent("quiz_restart");
      analyticsQuizCompleted = false;
      startReflection();
    });

  main.querySelectorAll(".recommendation-item a").forEach((link) => {
    link.addEventListener("click", () => trackAnalyticsEvent("product_click"));
  });

  main.querySelector("h1").focus();

  window.scrollTo(0, 0);
}

// ========================================
// QUESTIONNAIRE DATA VALIDATION
// ========================================

function validateQuestionnaire(data) {
  const errors = [];
  const seasonKeys = Object.keys(seasons);
  const questionIds = new Set();

  const maximumScores = Object.fromEntries(seasonKeys.map((s) => [s, 0]));

  if (!Array.isArray(data)) {
    return ["Questionnaire must be an array."];
  }

  if (data.length !== 12) {
    errors.push("Questionnaire must contain exactly 12 questions.");
  }

  data.forEach((question, qi) => {
    const expectedId = "Q" + String(qi + 1).padStart(3, "0");

    if (!question || typeof question !== "object") {
      errors.push(`${expectedId}: Invalid question object.`);
      return;
    }

    // Validate question ID

    if (question.id !== expectedId) {
      errors.push(`Expected ${expectedId}, found ${question.id}.`);
    }

    if (questionIds.has(question.id)) {
      errors.push(`Duplicate question ID: ${question.id}.`);
    }

    questionIds.add(question.id);

    // Validate question text

    if (typeof question.question !== "string" || !question.question.trim()) {
      errors.push(`${question.id}: Question text is missing.`);
    }

    // Validate answer count

    if (!Array.isArray(question.answers)) {
      errors.push(`${question.id}: Answers must be an array.`);
      return;
    }

    if (question.answers.length !== 6) {
      errors.push(`${question.id}: Must contain exactly six answers.`);
    }

    const answerIds = new Set();

    const questionMaximums = Object.fromEntries(seasonKeys.map((s) => [s, 0]));

    question.answers.forEach((answer, ai) => {
      const expectedAnswerId = "A" + String(ai + 1).padStart(2, "0");

      if (!answer || typeof answer !== "object") {
        errors.push(
          `${question.id}/${expectedAnswerId}: Invalid answer object.`,
        );
        return;
      }

      const ref = `${question.id}/${answer.id}`;

      // Validate answer ID

      if (answer.id !== expectedAnswerId) {
        errors.push(`${ref}: Expected answer ID ${expectedAnswerId}.`);
      }

      if (answerIds.has(answer.id)) {
        errors.push(`${ref}: Duplicate answer ID.`);
      }

      answerIds.add(answer.id);

      // Validate answer text

      if (typeof answer.text !== "string" || !answer.text.trim()) {
        errors.push(`${ref}: Answer text is missing.`);
      }

      // Validate scoring weight object

      if (
        !answer.weights ||
        typeof answer.weights !== "object" ||
        Array.isArray(answer.weights)
      ) {
        errors.push(`${ref}: Invalid scoring weights.`);
        return;
      }

      if (
        Object.keys(answer.weights).length !== seasonKeys.length ||
        !seasonKeys.every((s) => Object.hasOwn(answer.weights, s))
      ) {
        errors.push(`${ref}: Must contain all five season weights.`);
      }

      // Validate individual weights

      seasonKeys.forEach((s) => {
        const w = answer.weights[s];

        if (!Number.isInteger(w) || w < 0 || w > 3) {
          errors.push(`${ref}: Invalid ${s} weight.`);
        } else if (answer.id !== "A06") {
          questionMaximums[s] = Math.max(questionMaximums[s], w);
        }
      });

      // Validate neutral answer

      if (answer.id === "A06") {
        if (ai !== 5) {
          errors.push(`${ref}: Neutral answer must appear last.`);
        }

        if (answer.text !== "None of these quite fit me.") {
          errors.push(`${ref}: Incorrect neutral answer text.`);
        }

        if (!seasonKeys.every((s) => answer.weights[s] === 0)) {
          errors.push(`${ref}: Neutral weights must all be zero.`);
        }
      } else {
        // Validate substantive answers

        if (!seasonKeys.some((s) => answer.weights[s] > 0)) {
          errors.push(`${ref}: Must have a positive scoring weight.`);
        }
      }
    });

    // Accumulate maximum possible scores

    seasonKeys.forEach((s) => {
      maximumScores[s] += questionMaximums[s];
    });
  });

  // Validate season coverage

  seasonKeys.forEach((s) => {
    if (maximumScores[s] === 0) {
      errors.push(`${s}: Maximum possible score must be positive.`);
    }
  });

  return errors;
}
