// ==========================================
// === STAGE 2: ITHACA GORGE MODULE       ===
// ==========================================

const STAGE2_WIRELESS_UNLOCK_JOULES = 50;
const STAGE2_HAND_CRANK_JOULES = 1;
const STAGE2_TRANSCEIVER_COST = { joules: 30, wiring: 15 };

const STAGE2_ARRIVAL_LOG = "\u26A1 [SYSTEM] Reached Ithaca Gorge outpost. Heavy gear stripped; crank dynamo, 20 wire & local scraps on hand.";
const STAGE2_BETRAYAL_LOG = "\u26A0\uFE0F [ALERT] Northern relay silent\u2014that dispatch was spoofed by Edison Trust! With our defense plans north, a heavy strike is hitting Poughkeepsie.";
const STAGE2_FORK2_BOLD_LOG = "\uD83D\uDCE1 [NOTE] They read our push and baited us out of the millhouse\u2014leaving Poughkeepsie wide open.";
const STAGE2_FORK2_PRUDENT_LOG = "\uD83D\uDCE1 [NOTE] Even digging in couldn\u2019t stop a false order\u2014they turned caution into a detour.";
const STAGE2_WIRELESS_UNLOCK_LOG = "\uD83D\uDCE1 [UNLOCK] Enough charge cranked to rig a radio receiver. Wireless bypasses Trust telegraph taps\u2014transceiver ready.";
const STAGE2_TRANSCEIVER_CRAFTED_LOG = "\uD83D\uDCE1 [WIRELESS] Radiowave Transceiver live! Off-the-grid signal pinging Wardenclyffe & Poughkeepsie beyond Trust ears.";

// === STAGE 2 ITHACA ARRIVAL & BETRAYAL ===
function getStage2Fork2PersonalityLine() {
    const forkChoice = (gameState && gameState.meta) ? gameState.meta.stage1_forkChoice : null;
    if (forkChoice === "AC_1" || forkChoice === "DC_2") {
        return STAGE2_FORK2_BOLD_LOG;
    }
    return STAGE2_FORK2_PRUDENT_LOG;
}

function launchStage2() {
    if (!gameState) return;
    if (!gameState.meta) gameState.meta = {};
    if (!gameState.resources) gameState.resources = { joules: 0, wiring: 0, knowledgePoints: 0 };
    if (!gameState.caps) gameState.caps = { joulesMax: 100, wireStorageCap: 20, wiringMax: 20 };

    gameState.meta.currentStage = 2;
    gameState.meta.stage2_crankedJoules = 0;
    gameState.meta.stage2_wirelessUnlocked = false;
    gameState.meta.stage2_transceiverCrafted = false;

    gameState.caps.joulesMax = 100;
    gameState.caps.wireStorageCap = Math.max(gameState.caps.wireStorageCap || 20, 20);
    gameState.caps.wiringMax = Math.max(gameState.caps.wiringMax || 20, 20);

    gameState.resources.joules = 0;
    gameState.resources.wiring = 20;

    const stage1PanelIDs = [
        "stage-1-container",
        "flume-gate-controls",
        "heavy-loom-controls",
        "stage1-fork2-card",
        "stage1-ithaca-dispatch-card"
    ];
    stage1PanelIDs.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.classList.add("hidden");
    });

    const stage2Container = document.getElementById("stage-2-container");
    if (stage2Container) {
        stage2Container.classList.remove("hidden");
    }

    enforceBoundaries();

    writeLog(STAGE2_ARRIVAL_LOG, "system");
    writeLog(STAGE2_BETRAYAL_LOG, "warning");
    writeLog(getStage2Fork2PersonalityLine(), "system");

    if (typeof renderUI === "function") {
        renderUI();
    }
}

function tickStage2() {
    if (!gameState || !gameState.meta || gameState.meta.currentStage !== 2) return;

    const cranked = (typeof gameState.meta.stage2_crankedJoules === "number" && !isNaN(gameState.meta.stage2_crankedJoules))
        ? gameState.meta.stage2_crankedJoules
        : 0;

    if (!gameState.meta.stage2_wirelessUnlocked && cranked >= STAGE2_WIRELESS_UNLOCK_JOULES) {
        gameState.meta.stage2_wirelessUnlocked = true;
        writeLog(STAGE2_WIRELESS_UNLOCK_LOG, "unlock");
    }
}

// === STAGE 2 HAND-CRANK & RADIOWAVE TRANSCEIVER ===
function getStage2EffectiveJoulesMax() {
    const capMax = (gameState && gameState.caps && typeof gameState.caps.joulesMax === "number")
        ? gameState.caps.joulesMax
        : 100;
    return Math.min(100, capMax);
}

function handCrankStage2() {
    if (!gameState || !gameState.meta || gameState.meta.currentStage !== 2) return;
    if (!gameState.resources) gameState.resources = { joules: 0, wiring: 0, knowledgePoints: 0 };

    const effectiveMax = getStage2EffectiveJoulesMax();
    const curJoules = (typeof gameState.resources.joules === "number" && !isNaN(gameState.resources.joules))
        ? gameState.resources.joules
        : 0;

    gameState.resources.joules = Math.min(effectiveMax, curJoules + STAGE2_HAND_CRANK_JOULES);
    gameState.meta.stage2_crankedJoules = (gameState.meta.stage2_crankedJoules || 0) + STAGE2_HAND_CRANK_JOULES;

    if (!gameState.meta.stage2_wirelessUnlocked && gameState.meta.stage2_crankedJoules >= STAGE2_WIRELESS_UNLOCK_JOULES) {
        gameState.meta.stage2_wirelessUnlocked = true;
        writeLog(STAGE2_WIRELESS_UNLOCK_LOG, "unlock");
    }

    enforceBoundaries();
    writeFlavorLog("crank", "action");

    if (typeof renderUI === "function") {
        renderUI();
    }
}

function canCraftStage2Transceiver() {
    if (!gameState || !gameState.meta || gameState.meta.currentStage !== 2) return false;
    if (!gameState.meta.stage2_wirelessUnlocked) return false;
    if (gameState.meta.stage2_transceiverCrafted) return false;

    const curJoules = (gameState.resources && typeof gameState.resources.joules === "number") ? gameState.resources.joules : 0;
    const curWiring = (gameState.resources && typeof gameState.resources.wiring === "number") ? gameState.resources.wiring : 0;

    return curJoules >= STAGE2_TRANSCEIVER_COST.joules && curWiring >= STAGE2_TRANSCEIVER_COST.wiring;
}

function craftStage2Transceiver() {
    if (!canCraftStage2Transceiver()) return;

    gameState.resources.joules -= STAGE2_TRANSCEIVER_COST.joules;
    gameState.resources.wiring -= STAGE2_TRANSCEIVER_COST.wiring;
    gameState.meta.stage2_transceiverCrafted = true;

    enforceBoundaries();
    writeLog(STAGE2_TRANSCEIVER_CRAFTED_LOG, "unlock");

    if (typeof renderUI === "function") {
        renderUI();
    }
}

const btnCrankStage2 = document.getElementById("btn-crank");
if (btnCrankStage2) {
    btnCrankStage2.addEventListener("click", (event) => {
        if (!gameState || !gameState.meta || gameState.meta.currentStage !== 2) return;
        event.stopImmediatePropagation();
        handCrankStage2();
    }, true);
}

const btnCraftRadiowaveTransceiver = document.getElementById("btn-craft-radiowave-transceiver");
if (btnCraftRadiowaveTransceiver) {
    btnCraftRadiowaveTransceiver.addEventListener("click", () => {
        craftStage2Transceiver();
    });
}