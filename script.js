let state = JSON.parse(localStorage.getItem("fieldState")) || {
    visits: 0,
    crops: 0,
    flowers: 0,
    butterflies: 0,
    birds: 0,
    trees: 0
};

state.visits++;

const events = [
    "crop",
    "flower",
    "butterfly",
    "bird",
    "tree"
];

const currentEvent = events[(state.visits - 1) % events.length];

let message = "";

switch (currentEvent) {

    case "crop":
        state.crops++;
        message = "🌱 A new crop has appeared!";
        break;

    case "flower":
        state.flowers++;
        message = "🌻 A flower has bloomed!";
        break;

    case "butterfly":
        state.butterflies++;
        message = "🦋 A butterfly arrived!";
        break;

    case "bird":
        state.birds++;
        message = "🐦 A bird visited the field!";
        break;

    case "tree":
        state.trees++;
        message = "🌳 A tree has grown bigger!";
        break;
}

localStorage.setItem("fieldState", JSON.stringify(state));

document.getElementById("eventMessage").innerText = message;

const field =
    "🌱".repeat(state.crops) + "<br>" +
    "🌻".repeat(state.flowers) + "<br>" +
    "🦋".repeat(state.butterflies) + "<br>" +
    "🐦".repeat(state.birds) + "<br>" +
    "🌳".repeat(state.trees);

document.getElementById("field").innerHTML = field;