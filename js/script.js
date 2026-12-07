
// =====================================
// ELEMENTS
// =====================================

const opening = document.getElementById("opening");
const treeScene = document.getElementById("treeScene");
const letterScene = document.getElementById("letterScene");

const startBtn = document.getElementById("startBtn");
const letterBtn = document.getElementById("letterBtn");
const replayBtn = document.getElementById("replayBtn");

const seedHeart = document.getElementById("seedHeart");
const treeTop = document.getElementById("treeTop");
const treeMessage = document.getElementById("treeMessage");

const backgroundMusic = document.getElementById("backgroundMusic");


// =====================================
// RELATIONSHIP START DATE
// =====================================

const startDate = new Date("2024-11-03T00:00:00");


// =====================================
// SCENE SWITCHING
// =====================================

function showScene(scene) {
    document.querySelectorAll(".scene").forEach(item => {
        item.classList.remove("active");
    });

    scene.classList.add("active");
}


// =====================================
// HEART-SHAPED TREE LEAVES
// =====================================

function createHeartLeaves() {

    treeTop.innerHTML = "";

    const colors = [
        "#ff176b",
        "#f72585",
        "#e91e63",
        "#ff3158",
        "#ff5722",
        "#ff8c00",
        "#ffc107",
        "#f44336",
        "#d81b60",
        "#ff69a6",
        "#ff4081",
        "#ff9e35"
    ];

    const totalLeaves = 650;

    let created = 0;
    let attempts = 0;

    while (created < totalLeaves && attempts < 20000) {

        attempts++;

        const x = (Math.random() * 2.4) - 1.2;
        const y = (Math.random() * 2.2) - 1.1;

        const equation =
            Math.pow(x * x + y * y - 1, 3) -
            x * x * Math.pow(y, 3);

        if (equation > 0) continue;

        const leaf = document.createElement("span");

        leaf.classList.add("tree-leaf");
        leaf.textContent = "♥";

        const left = ((x + 1.2) / 2.4) * 100;
        const top = ((1.1 - y) / 2.2) * 100;

        const size = 8 + Math.random() * 13;
        const delay = Math.random() * 3.5;
        const rotation = Math.floor(Math.random() * 80 - 40);

        leaf.style.left = `${left}%`;
        leaf.style.top = `${top}%`;
        leaf.style.fontSize = `${size}px`;

        leaf.style.color =
            colors[Math.floor(Math.random() * colors.length)];

        leaf.style.setProperty("--delay", `${delay}s`);
        leaf.style.setProperty("--rotation", `${rotation}deg`);

        treeTop.appendChild(leaf);

        created++;
    }
}


// =====================================
// TREE GROWING ANIMATION
// =====================================

let animationTimers = [];

function clearTreeTimers() {

    animationTimers.forEach(timer => {
        clearTimeout(timer);
    });

    animationTimers = [];
}

function startTreeAnimation() {

    clearTreeTimers();

    treeScene.classList.remove(
        "grow-trunk",
        "grow-branches",
        "grow-leaves",
        "tree-moved"
    );

    treeMessage.classList.remove("visible");

    treeTop.innerHTML = "";

    // STEP 1: Trunk grows first
    animationTimers.push(setTimeout(() => {
        treeScene.classList.add("grow-trunk");
    }, 1300));

    // STEP 2: Branches grow
    animationTimers.push(setTimeout(() => {
        treeScene.classList.add("grow-branches");
    }, 2800));

    // STEP 3: Leaves appear
    animationTimers.push(setTimeout(() => {
        createHeartLeaves();
        treeScene.classList.add("grow-leaves");
    }, 3700));

    // STEP 4: Tree moves right
    animationTimers.push(setTimeout(() => {
        treeScene.classList.add("tree-moved");
    }, 7200));

    // STEP 5: Message appears
    animationTimers.push(setTimeout(() => {
        treeMessage.classList.add("visible");
    }, 8500));
}


// =====================================
// COUNTDOWN
// =====================================

function updateCountdown() {

    const now = new Date();
    const difference = now - startDate;

    if (isNaN(startDate.getTime()) || difference < 0) {
        return;
    }

    const totalSeconds = Math.floor(difference / 1000);

    const days = Math.floor(totalSeconds / 86400);

    const hours = Math.floor(
        (totalSeconds % 86400) / 3600
    );

    const minutes = Math.floor(
        (totalSeconds % 3600) / 60
    );

    const seconds = totalSeconds % 60;

    const counter = document.getElementById("counter");

    counter.innerHTML = `
        <span>${days} Days</span>
        <span>${String(hours).padStart(2, "0")} Hours</span>
        <span>${String(minutes).padStart(2, "0")} Minutes</span>
        <span>${String(seconds).padStart(2, "0")} Seconds</span>
    `;
}


// =====================================
// OPEN GIFT + START MUSIC
// =====================================

startBtn.addEventListener("click", async () => {

    showScene(treeScene);

    startTreeAnimation();

    // Music starts when the gift is opened
    try {
        await backgroundMusic.play();
    } catch (error) {
        console.log("Music playback failed:", error);
    }

});


// =====================================
// OPEN LOVE LETTER
// =====================================

letterBtn.addEventListener("click", () => {

    showScene(letterScene);

});


// =====================================
// REPLAY ANIMATION
// =====================================

replayBtn.addEventListener("click", () => {

    showScene(treeScene);

    startTreeAnimation();

});


// =====================================
// INITIALIZE
// =====================================

updateCountdown();

setInterval(updateCountdown, 1000);

// Show opening scene first
showScene(opening);
