
// ========================================
// THE UNBUSY LIFE
// EMOTIONAL SEASON CONTENT
// Version 1.1
// Language: American English
// ========================================

const seasonContent = {

    GROWTH: {
        name: "Growth",
        title: "The Season of Growth",
        color: "#476B40",
        backgroundColor: "#E1E9D9",
        subtitle: "You can grow without rushing.",

        description: [
            "Your answers suggest that curiosity, exploration, and meaningful ambition are particularly present in your life right now.",
            "You may be discovering new interests or wondering what else you are capable of. You don't necessarily need a different life. You may simply be ready to explore more of this one."
        ],

        insight: "Being happy with your life does not mean you have to stop growing. Contentment and ambition can coexist.",

        reflection: "Which of your ambitions would you still pursue if nobody could ever find out that you achieved them?",

        action: "Spend 30 minutes exploring something that genuinely interests you, without requiring it to become productive or profitable.",

        reminder: "Growth does not have to come at the expense of peace.",

        recommendation: null
    },

    REST: {
        name: "Rest",
        title: "The Season of Rest",
        color: "#456B87",
        backgroundColor: "#DFE8EF",
        subtitle: "Rest is part of living.",

        description: [
            "Your answers suggest that having more breathing room may be particularly important to you right now.",
            "You may still have ambitions and interests, but your available energy deserves consideration alongside your responsibilities."
        ],

        insight: "An empty space in your calendar does not automatically need to be filled.",

        reflection: "If you stopped treating rest as something you had to earn, what would change about your everyday life?",

        action: "Leave 30 minutes between two demanding activities. Resist the temptation to fill that space with another task.",

        reminder: "You are allowed to have time that belongs entirely to you.",

        recommendation: "SLOW_LIVING"
    },

    REBUILDING: {
        name: "Rebuilding",
        title: "The Season of Rebuilding",
        color: "#8C4E36",
        backgroundColor: "#F0E0D6",
        subtitle: "Begin again without punishing yourself.",

        description: [
            "Your answers suggest that reconnecting with something meaningful may be important to you right now.",
            "Perhaps your routines have changed, something hasn't gone as planned, or you've temporarily lost touch with a part of your life that matters to you."
        ],

        insight: "An interruption does not erase the progress you made before it.",

        reflection: "What would beginning again look like if you didn't feel the need to compensate for the time you've lost?",

        action: "Return to one meaningful habit in its simplest form. Don't try to catch up on everything you missed.",

        reminder: "You can evaluate your progress without judging yourself.",

        recommendation: null
    },

    TRANSITION: {
        name: "Transition",
        title: "The Season of Transition",
        color: "#705480",
        backgroundColor: "#E9E1EF",
        subtitle: "You don't need everything figured out.",

        description: [
            "Your answers suggest that questions about direction, priorities, or personal meaning may be occupying your thoughts.",
            "Something that once mattered to you may no longer feel as important. You may be reconsidering what success means or discovering that your interests have changed."
        ],

        insight: "Changing your mind does not necessarily mean your previous decisions were wrong.",

        reflection: "Which parts of your life are you continuing because you genuinely want them, and which are you continuing simply because they have become familiar?",

        action: "Revisit one commitment or goal. Ask yourself whether you would still choose it if you were making that decision today.",

        reminder: "You are allowed to outgrow a direction you once chose.",

        recommendation: "LIFE_AUDIT"
    },

    SAVOURING: {
        name: "Savoring",
        title: "The Season of Savoring",
        color: "#795B18",
        backgroundColor: "#F2E8CC",
        subtitle: "A meaningful life doesn't always need a next milestone.",

        description: [
            "Your answers suggest that appreciating the life you already have may be particularly meaningful to you right now.",
            "You may find satisfaction in familiar routines, ordinary experiences, and the freedom to spend your time in ways that feel right for you."
        ],

        insight: "Some of the things you once hoped for may have become so ordinary that you no longer recognize them as achievements.",

        reflection: "What do you have today that a previous version of yourself would have been genuinely grateful for?",

        action: "Notice three ordinary things in your day that you would miss if they were no longer part of your life.",

        reminder: "Not every season needs to be about becoming more.",

        recommendation: "LIFE_AUDIT"
    }
};


// ========================================
// OVERLAPPING EMOTIONAL SEASONS
// ========================================

const overlappingContent = {

    "GROWTH|REST": {
        title: "Ambition with Breathing Room",

        description: [
            "You may feel excited about new possibilities while recognizing that your energy has limits.",
            "Your desire to grow and your need for rest do not have to compete with each other."
        ],

        insight: "Having the motivation to do something does not always mean you have the capacity to do it right now.",

        reflection: "How could you pursue what excites you without borrowing energy from tomorrow?",

        action: "Choose one meaningful activity this week and give it a clear stopping time.",

        reminder: "Protecting your energy can help you sustain your ambitions.",

        recommendation: "SLOW_LIVING"
    },

    "GROWTH|REBUILDING": {
        title: "Growing from Where You Are",

        description: [
            "You may be ready to explore new possibilities while restoring something that previously mattered to you."
        ],

        insight: "Beginning again does not require returning to exactly who you were before.",

        reflection: "What would you like to rebuild, and what would you prefer to approach differently this time?",

        action: "Choose one familiar activity and experiment with a new, manageable way of doing it.",

        reminder: "Your previous experiences can inform your next steps without defining them.",

        recommendation: null
    },

    "GROWTH|TRANSITION": {
        title: "Exploring a New Direction",

        description: [
            "Your curiosity may be leading you to reconsider what you want from the next chapter of your life."
        ],

        insight: "You can explore a possibility without committing to it permanently.",

        reflection: "Which possibilities genuinely interest you, rather than simply appearing impressive?",

        action: "Try one small experiment related to something you've been curious about.",

        reminder: "Exploration does not require certainty.",

        recommendation: "LIFE_AUDIT"
    },

    "GROWTH|SAVOURING": {
        title: "Contentment with Curiosity",

        description: [
            "You may already appreciate your life while feeling curious about what else you could experience or create."
        ],

        insight: "Wanting to explore more does not mean your current life is lacking.",

        reflection: "What would you pursue if you already considered your life enough?",

        action: "Make time for something new without sacrificing an ordinary routine you already enjoy.",

        reminder: "You can appreciate where you are and remain curious about what comes next.",

        recommendation: "LIFE_AUDIT"
    },

    "REBUILDING|REST": {
        title: "Finding Your Footing Gently",

        description: [
            "You may want to restore meaningful routines while recognizing that recovery requires energy and patience."
        ],

        insight: "Returning to your previous pace is not the only measure of recovery.",

        reflection: "What could you begin again without demanding that you immediately return to your previous pace?",

        action: "Resume one meaningful routine at a level that feels manageable today.",

        reminder: "You do not have to rebuild everything at once.",

        recommendation: "SLOW_LIVING"
    },

    "REST|TRANSITION": {
        title: "Space Before Direction",

        description: [
            "You may be reconsidering your priorities while needing more breathing room to think clearly."
        ],

        insight: "Exhaustion can influence how you perceive your choices.",

        reflection: "Which decisions might feel different if you were less depleted?",

        action: "Give yourself some uninterrupted downtime before revisiting a nonurgent decision.",

        reminder: "Not every question requires an immediate answer.",

        recommendation: "SLOW_LIVING"
    },

    "REST|SAVOURING": {
        title: "Enjoying a Quieter Rhythm",

        description: [
            "You may appreciate the life you have while recognizing a need for more restorative time."
        ],

        insight: "Enjoying your life and needing a break from its demands can coexist.",

        reflection: "Which quiet moments genuinely replenish you, and which leave you feeling much the same afterward?",

        action: "Protect one enjoyable, restorative activity from unnecessary interruptions this week.",

        reminder: "A quieter day can be a meaningful day.",

        recommendation: "SLOW_LIVING"
    },

    "REBUILDING|TRANSITION": {
        title: "Reconsidering What to Restore",

        description: [
            "You may be finding your footing again while questioning whether your previous routines or goals still suit you."
        ],

        insight: "You do not need to restore everything simply because it was once part of your life.",

        reflection: "What deserves to return to your life, and what are you ready to leave behind?",

        action: "Identify one habit you want to restore and one expectation you no longer need.",

        reminder: "Beginning again can also mean choosing differently.",

        recommendation: "LIFE_AUDIT"
    },

    "REBUILDING|SAVOURING": {
        title: "Appreciating Life While Beginning Again",

        description: [
            "You may be restoring something meaningful without losing sight of what is already good in your life."
        ],

        insight: "An unfinished part of your life does not make the rest of it less valuable.",

        reflection: "What remains valuable in your life, even while other parts are unfinished?",

        action: "Take one manageable step toward rebuilding something, then spend time enjoying something already present in your life.",

        reminder: "You can appreciate your life while parts of it are still changing.",

        recommendation: "LIFE_AUDIT"
    },

    "SAVOURING|TRANSITION": {
        title: "Contentment Amid Uncertainty",

        description: [
            "You may appreciate your present circumstances without yet knowing what direction you want to take next."
        ],

        insight: "Uncertainty about the future does not have to diminish your enjoyment of the present.",

        reflection: "What can you enjoy today without needing certainty about tomorrow?",

        action: "Spend time doing something familiar that you enjoy without using that time to plan your future.",

        reminder: "Your present life deserves attention, even when your future is undecided.",

        recommendation: "LIFE_AUDIT"
    }
};


// ========================================
// ADDITIONAL RESULT TYPES
// ========================================

const additionalResultContent = {

    BETWEEN_SEASONS: {
        title: "Between Seasons",
        color: "#53664A",
        subtitle: "Different needs can exist at the same time.",

        description: [
            "Your answers suggest that several emotional needs may be present in your life right now.",
            "You don't have to choose one direction for every part of your life."
        ],

        insight: "Different areas of your life can be in different seasons.",

        reflection: "If you considered your work, relationships, health, and personal interests separately, what would each area of your life need from you right now?",

        action: "Choose one area of your life that needs attention this week. Give yourself permission to leave the others as they are.",

        reminder: "You don't need to move every part of your life forward at once.",

        recommendation: "LIFE_AUDIT"
    },

    INSUFFICIENT: {
        title: "A Little More Reflection",
        color: "#53664A",
        subtitle: "Not everything needs an immediate answer.",

        description: [
            "Your responses don't provide enough information to suggest a particular emotional season right now.",
            "Some questions may not reflect your circumstances, or you may simply need more time to understand what feels relevant to you."
        ],

        insight: null,

        reflection: "What has been occupying most of your emotional energy lately?",

        action: "Spend five quiet minutes noticing what has felt fulfilling, demanding, or uncertain over the past two weeks. You don't need to arrive at a conclusion.",

        reminder: "You can return to this reflection whenever you feel ready.",

        recommendation: null
    }
};


// ========================================
// OPTIONAL WORKBOOK RECOMMENDATIONS
// ========================================

const workbookRecommendations = {
    SLOW_LIVING: {
        title: "The Unbusy Life",
        format: "21-day slow living workbook",
        description: "Rediscover a pace of life that leaves you with time and energy for what matters.",
        url: "https://theunbusylife.etsy.com/listing/4625509342",
        cta: "Explore the workbook"
    },

    LIFE_AUDIT: {
        title: "The Life You've Stopped Noticing",
        format: "Life audit workbook with 25 guided questions",
        description: "Reconnect with what matters, reconsider your priorities, and recognize what you may have overlooked in your everyday life.",
        url: "https://theunbusylife.etsy.com/listing/4631441085",
        cta: "Explore the workbook"
    },

    SELF_ACCEPTANCE: {
        title: "When Nothing Needs Fixing",
        format: "7-day guided reflection journal",
        description: "Rethink your relationship with self-improvement and explore personal growth without the pressure to constantly become better.",
        url: "https://theunbusylife.etsy.com/listing/4632150344",
        cta: "Explore the journal"
    },

    ORDINARY_LIFE: {
        title: "The Beauty of Being Ordinary",
        format: "7-day interactive self-acceptance journal",
        description: "Discover fulfillment in everyday life without feeling that you need to achieve something extraordinary.",
        url: "https://theunbusylife.etsy.com/listing/4639536239",
        cta: "Explore the journal"
    },

    YEAR_END: {
        title: "End the Year in Peace",
        format: "14-day guided reflection journal",
        description: "Look back on your year with kindness, acknowledge what you have experienced, and welcome the next chapter without unnecessary pressure.",
        url: "https://theunbusylife.etsy.com/listing/4624896261",
        cta: "Explore the journal"
    }
};


// ========================================
// SHARED EDITORIAL CONTENT
// ========================================

const reflectionDisclaimer =
    "This tool is designed for personal reflection, not psychological assessment or diagnosis. Your emotional season may change as your circumstances change.";

const reflectionInstruction =
    "Answer based on how life has felt over the past two weeks, rather than how you generally see yourself or how you would ideally like to feel.";


// ========================================
// BETWEEN SEASONS PERSONALIZATION
// ========================================

const betweenSeasonSummaries = {

    GROWTH:
        "Curiosity and meaningful ambition.",

    REST:
        "More breathing room and restorative time.",

    REBUILDING:
        "Reconnecting with something meaningful.",

    TRANSITION:
        "Reconsidering your direction and priorities.",

    SAVOURING:
        "Appreciating the life you already have."

};


function getBetweenSeasonDetails(matchedSeasons) {

    return matchedSeasons.map(item => {

        const season = item.season;
        const content = seasonContent[season];

        if (!content || !betweenSeasonSummaries[season]) {
            throw new Error(
                `Unknown emotional season: ${season}`
            );
        }

        return {
            season,
            name: content.name,
            color: content.color,
            backgroundColor: content.backgroundColor,
            summary: betweenSeasonSummaries[season],
            reflection: content.reflection
        };
    });
}

// ========================================
// PERSONALIZED PRODUCT RECOMMENDATIONS
// ========================================

const distinctRecommendations = {
    GROWTH: ["SELF_ACCEPTANCE", "ORDINARY_LIFE"],
    REST: ["SLOW_LIVING", "SELF_ACCEPTANCE"],
    REBUILDING: ["LIFE_AUDIT", "SLOW_LIVING"],
    TRANSITION: ["LIFE_AUDIT", "SELF_ACCEPTANCE"],
    SAVOURING: ["ORDINARY_LIFE", "SLOW_LIVING"]
};

const overlappingRecommendations = {
    "GROWTH|REST": ["SLOW_LIVING", "SELF_ACCEPTANCE"],
    "GROWTH|REBUILDING": ["SELF_ACCEPTANCE", "LIFE_AUDIT"],
    "GROWTH|TRANSITION": ["LIFE_AUDIT", "SELF_ACCEPTANCE"],
    "GROWTH|SAVOURING": ["ORDINARY_LIFE", "SELF_ACCEPTANCE"],
    "REBUILDING|REST": ["SLOW_LIVING", "LIFE_AUDIT"],
    "REST|TRANSITION": ["LIFE_AUDIT", "SLOW_LIVING"],
    "REST|SAVOURING": ["SLOW_LIVING", "ORDINARY_LIFE"],
    "REBUILDING|TRANSITION": ["LIFE_AUDIT"],
    "REBUILDING|SAVOURING": ["LIFE_AUDIT", "ORDINARY_LIFE"],
    "SAVOURING|TRANSITION": ["LIFE_AUDIT", "ORDINARY_LIFE"]
};

function isYearEndSeason(date = new Date()) {
    const month = date.getMonth();
    const day = date.getDate();

    return month === 11 || (month === 0 && day <= 15);
}

function getProductRecommendations(content, date = new Date()) {

    if (content.type === "INSUFFICIENT") {
        return [];
    }

    const seasonIds = (content.seasonNames || []).map(name => {
        const normalized = name.trim().toUpperCase();

        return normalized === "SAVORING"
            ? "SAVOURING"
            : normalized;
    });

    let recommendationIds = [];

    switch (content.type) {

        case "DISTINCT":
            recommendationIds = [
                ...(distinctRecommendations[seasonIds[0]] || [])
            ];
            break;

        case "OVERLAPPING": {
            const key = [...seasonIds].sort().join("|");

            recommendationIds = [
                ...(overlappingRecommendations[key] || [])
            ];
            break;
        }

        case "BETWEEN_SEASONS":
            recommendationIds = ["LIFE_AUDIT"];

            if (seasonIds.includes("REST")) {
                recommendationIds.push("SLOW_LIVING");
            } else if (seasonIds.includes("GROWTH")) {
                recommendationIds.push("SELF_ACCEPTANCE");
            } else if (seasonIds.includes("SAVOURING")) {
                recommendationIds.push("ORDINARY_LIFE");
            }
            break;

        default:
            return [];
    }

    if (isYearEndSeason(date)) {
        recommendationIds.push("YEAR_END");
    }

    return [...new Set(recommendationIds)]
        .filter(id => workbookRecommendations[id])
        .map(id => ({
            id,
            ...workbookRecommendations[id],
            isSeasonal: id === "YEAR_END"
        }));
}

// ========================================
// PRODUCT COVER IMAGES
// ========================================

const productCovers = {
    SLOW_LIVING: "assets/covers/the-unbusy-life.webp",
    LIFE_AUDIT: "assets/covers/life-audit.webp",
    SELF_ACCEPTANCE: "assets/covers/when-nothing-needs-fixing.webp",
    ORDINARY_LIFE: "assets/covers/beauty-of-being-ordinary.webp",
    YEAR_END: "assets/covers/end-the-year-in-peace.webp"
};