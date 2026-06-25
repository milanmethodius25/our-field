// ── Quotes ────────────────────────────────────────────

const quotes = [
    {
        text: "You are my today and all of my tomorrows.",
        author: "— Leo Christopher"
    },
    {
        text: "In you, I've found the love of my life and my closest, truest friend.",
        author: "— Unknown"
    },
    {
        text: "Every time I see you, I fall in love all over again.",
        author: "— Unknown"
    },
    {
        text: "You make my heart bloom like a field in spring.",
        author: "— for you 💗"
    },
    {
        text: "The best thing to hold onto in life is each other.",
        author: "— Audrey Hepburn"
    },
    {
        text: "I love you not only for what you are, but for what I am when I am with you.",
        author: "— Roy Croft"
    },
    {
        text: "You are my sunshine on the cloudiest days.",
        author: "— for you 💗"
    },
    {
        text: "Where there is love, there is life.",
        author: "— Mahatma Gandhi"
    },
    {
        text: "You are the poem I never knew how to write.",
        author: "— for you 💗"
    },
    {
        text: "I would rather spend one lifetime with you than face all the ages of this world alone.",
        author: "— J.R.R. Tolkien"
    },
    {
        text: "Every visit you make here makes this world more beautiful.",
        author: "— always, for you 💗"
    },
    {
        text: "To love and be loved is to feel the sun from both sides.",
        author: "— David Viscott"
    },
    {
        text: "You have bewitched me, body and soul.",
        author: "— Jane Austen"
    },
    {
        text: "My favorite place in all the world is next to you.",
        author: "— for you 💗"
    },
    {
        text: "Whatever our souls are made of, yours and mine are the same.",
        author: "— Emily Brontë"
    },
];

// ── State ─────────────────────────────────────────────

const STORAGE_KEY = "ourField_v2";

let state = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {
    visits: 0,
    butterflies: 0,
    usedQuotes: [],
};

state.visits++;
state.butterflies++;
localStorage.setItem(STORAGE_KEY, JSON.stringify(state));

// ── Update counters ───────────────────────────────────

document.getElementById("visitCount").textContent = state.visits;
document.getElementById("butterflyCount").textContent = state.butterflies;

// ── Banner ────────────────────────────────────────────

document.getElementById("eventSub").textContent = "You visited and something beautiful arrived.";
document.getElementById("eventMain").textContent = "🦋 A new butterfly found its way to you! Tap it.";

// ── Render butterflies ────────────────────────────────

const garden = document.getElementById("garden");

function rand(min, max) {
    return min + Math.random() * (max - min);
}

// Safe zone: avoid cards in corners and banner at bottom
// Cards: top-left ~0-22% wide, top-right ~78-100%, top 0-20% tall
// Banner: bottom ~10%, center ~25-75% wide
function isSafe(left, top) {
    if (top < 22 && left < 24) return false; // visit card
    if (top < 22 && left > 74) return false; // butterfly card
    if (top < 20 && left > 30 && left < 70) return false; // header
    if (top > 78 && left > 22 && left < 78) return false; // banner
    return true;
}

function safePosition() {
    let left, top, tries = 0;
    do {
        left = rand(5, 90);
        top = rand(12, 82);
        tries++;
    } while (!isSafe(left, top) && tries < 40);
    return { left, top };
}

for (let i = 0; i < state.butterflies; i++) {
    const isNew = (i === state.butterflies - 1);
    const { left, top } = safePosition();

    const el = document.createElement("div");
    el.className = "butterfly flutter" + (isNew ? " new-butterfly" : "");
    el.textContent = "🦋";
    el.style.left = left + "%";
    el.style.top = top + "%";
    if (!isNew) el.style.animationDelay = rand(0, 0.6) + "s";

    // Each butterfly gets a unique quote from the pool
    const quoteIndex = i % quotes.length;
    el.dataset.quote = quoteIndex;

    el.addEventListener("click", () => showQuote(quoteIndex));
    garden.appendChild(el);
}

// ── Quote popup ───────────────────────────────────────

function showQuote(index) {
    const q = quotes[index];
    document.getElementById("quoteText").textContent = "\u201C" + q.text + "\u201D";
    document.getElementById("quoteAuthor").textContent = q.author;
    document.getElementById("quoteOverlay").classList.add("active");
}

function closeQuote() {
    document.getElementById("quoteOverlay").classList.remove("active");
}

// Close on Escape key
document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeQuote();
});

console.log("🦋 Our Field — visit #" + state.visits, state);