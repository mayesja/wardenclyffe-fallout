// === STAGE 1: POUGHKEEPSIE TRANSITION & ARRIVAL ===
if (btnLaunchExpedition) {
    btnLaunchExpedition.addEventListener("click", () => {
        console.log("LAUNCH BUTTON CLICKED!");

        const isPathA = gameState.meta.stage0_ideologicalChoice === "A";
        const minWires = 40;
        const minGens = isPathA ? 2 : 5;

        console.log("Current Crate Wires:", gameState.crate ? gameState.crate.wires : "undefined");
        console.log("Current Crate Gens:", gameState.crate ? gameState.crate.generators : "undefined");
        console.log("Required Wires:", minWires, "Required Gens:", minGens);

        if (gameState.crate && gameState.crate.wires >= minWires && gameState.crate.generators >= minGens) {
            console.log("Requirements met! Launching...");

            // === STAGE 1 LAUNCH RESET ===
            gameState.meta.currentStage = 1;
            gameState.meta.stage1CrateUnpacked = false;
            gameState.meta.stage1CrisisTriggered = false;
            gameState.meta.stage1FlumeWheelUnlocked = false;
            gameState.meta.flumeRetrofitActive = false;
            gameState.meta.flumeRetrofitRemaining = 0;
            gameState.meta.flumeRetrofitCompleted = false;
            gameState.meta.flumeWheelActive = false;
            gameState.meta.hydroOnline = false;
            gameState.meta.shaftRpm = 0;
            gameState.meta.siltDecayAccumulator = 0;
            gameState.meta.siltDragAccumulator = 0;
            gameState.meta.clearGratesCooldown = 0;
            gameState.meta.flumeGateUnlocked = false;
            gameState.meta.flumeGateMode = "NOMINAL";
            gameState.meta.siltChoked = false;
            gameState.meta.escalation100AlertFired = false;
            gameState.meta.heavyLoomUnlocked = false;
            gameState.meta.heavyLoomBuilding = false;
            gameState.meta.heavyLoomBuildRemaining = 0;
            gameState.meta.heavyLoomBuilt = false;
            gameState.meta.heavyLoomActive = false;
            gameState.meta.heavyLoomProgress = 0;
            gameState.meta.stage1ForkTriggered = false;
            gameState.meta.stage1ForkDecoding = false;
            gameState.meta.stage1ForkDecodeTimer = 0;
            gameState.meta.stage1ForkChoiceReady = false;
            gameState.meta.stage1_forkChoice = null;
            gameState.meta.inductionCoilCount = 0;
            gameState.meta.submergedBuoyCount = 0;
            gameState.meta.accumulatorCellCount = 0;
            gameState.meta.municipalTapCount = 0;
            gameState.meta.branchBuildActive = false;
            gameState.meta.branchBuildRemaining = 0;
            gameState.meta.branchBuildTotal = 0;
            gameState.meta.branchBuildKey = null;

            // 2. Hard-reset local resource balances back to baseline zero
            gameState.resources.joules = 0;
            gameState.resources.wiring = 0;
            gameState.caps.joulesMax = 100.0;
            gameState.caps.wireStorageCap = 20;

            // 3. Clear Stage 0 structures so the game loop stops passive generation (+0 J/s)
            if (gameState.structures) {
                if (gameState.structures.turbines) gameState.structures.turbines.count = 0;
                gameState.structures.acGenerators = 0;
                gameState.structures.leydenJars = 0;
                gameState.structures.faradayCages = 0;
                if (gameState.structures.junctionBox) gameState.structures.junctionBox.count = 0;
                if (gameState.structures.automatedLoom) {
                    gameState.structures.automatedLoom.built = false;
                    gameState.structures.automatedLoom.count = 0;
                    gameState.structures.automatedLoom.speedSetting = 0;
                    gameState.structures.automatedLoom.tensionSetting = "off";
                    gameState.structures.automatedLoom.isBroken = false;
                }
            }

            // 4. Output transition story dispatch messages to terminal log (log history remains untouched)
            writeStoryLog("\u26A1 [SYSTEM] EXPEDITION LAUNCH CONFIRMED\nPrimary vault doors sealed at 0400 hrs. Wardenclyffe core isolated at 70ft depth; auto-pilot relays live on low baseline draw. Station running autonomously in silent background. Freight transit along Hudson Line complete.", "unlock");

            writeStoryLog("\uD83D\uDCE1 [LOG] POUGHKEEPSIE FIELD OFFICE\nOperations established inside Hudson River millhouse. Unpacking Expedition Crate. Manual crank dynamo bolted to timber framing. Long-distance line confirms Wardenclyffe auto-pilot signal holds steady across Long Island Sound.", "unlock");

            // 5. Explicitly hide Stage 0 panels
            const stage0PanelIDs = [
                "panel-warehouse",
                "panel-overcharge",
                "panel-transport-crate",
                "panel-loom-controls",
                "panel-loom-upgrade",
                "stage0-ideological-choice",
                "marker-grid-branch"
            ];

            stage0PanelIDs.forEach(id => {
                const el = document.getElementById(id);
                if (el) el.classList.add("hidden");
            });

            if (btnLaunchExpedition) btnLaunchExpedition.classList.add("hidden");

            // 6. Reveal Stage 1 container and ensure UNPACK CRATE button is styled correctly
            const stage1Container = document.getElementById("stage-1-container");
            const btnUnpackCrate = document.getElementById("btn-unpack-crate");

            if (stage1Container) stage1Container.classList.remove("hidden");
            if (btnUnpackCrate) {
                btnUnpackCrate.classList.remove("hidden");
                btnUnpackCrate.disabled = false;
                btnUnpackCrate.className = "brass-btn btn-special";
                btnUnpackCrate.innerHTML = '<span class="btn-text">[ UNPACK EXPEDITION CRATE ]</span><span class="btn-subtext">Transfer stowed inventory to Poughkeepsie Station</span>';
            }

            // 7. Trigger UI re-render
            renderUI();
        } else {
            console.log("Launch requirements NOT met yet.");
        }
    });
}

// === STAGE 1: POUGHKEEPSIE CRATE UNPACKING ===
const btnUnpackCrateStage1 = document.getElementById("btn-unpack-crate");
if (btnUnpackCrateStage1) {
    btnUnpackCrateStage1.addEventListener("click", () => {
        if (gameState.meta.currentStage !== 1 || gameState.meta.stage1CrateUnpacked) return;

        const crateWires = gameState.crate ? (gameState.crate.wires || 0) : 0;
        const crateUnits = gameState.crate ? (gameState.crate.generators || 0) : 0;
        const isPathA = gameState.meta.stage0_ideologicalChoice === "A";

        // Bring ONLY packed crate items online; leave all un-packed Wardenclyffe structures offline/zeroed
        if (gameState.structures) {
            if (gameState.structures.turbines) gameState.structures.turbines.count = 0;
            gameState.structures.acGenerators = 0;
            gameState.structures.leydenJars = 0;
            gameState.structures.faradayCages = 0;
            if (gameState.structures.junctionBox) gameState.structures.junctionBox.count = 0;
            if (gameState.structures.automatedLoom) {
                gameState.structures.automatedLoom.built = false;
                gameState.structures.automatedLoom.count = 0;
                gameState.structures.automatedLoom.tensionSetting = "off";
                gameState.structures.automatedLoom.isBroken = false;
            }
        }

        // Set wire storage capacity ceiling to 100 and add packed crate wiring
        gameState.caps.wireStorageCap = 100;
        gameState.resources.wiring = (gameState.resources.wiring || 0) + crateWires;

        if (isPathA) {
            // Path A (AC): Deploy packed AC Generators (+5J/sec each) and lock Joule ceiling to 150J
            gameState.structures.acGenerators = crateUnits;
            gameState.caps.joulesMax = 150.0;
            gameState.resources.joules = Math.min(gameState.resources.joules || 0, gameState.caps.joulesMax);
            if (gameState.crate) {
                gameState.crate.wires = 0;
                gameState.crate.generators = 0;
            }
            gameState.meta.stage1CrateUnpacked = true;

            btnUnpackCrateStage1.disabled = true;
            btnUnpackCrateStage1.classList.add("hidden");

            writeLog("\uD83D\uDCE1 [LOG] UNPACKING COMPLETED: AC ASSETS\nAC Generators connected to local bus-bar (+5J/sec each). WARNING: Local storage array locked at Wardenclyffe 150J ceiling. High power output will cause immediate containment overflow and energy venting unless dumped into wire forging.", "unlock");
        } else {
            // Path B (DC): Mount packed Leyden Jars (+100J capacity each) filled to full capacity; passive gen = 0J/sec
            gameState.structures.leydenJars = crateUnits;
            gameState.caps.joulesMax = 100.0 + (crateUnits * 100.0);
            gameState.resources.joules = gameState.caps.joulesMax;
            if (gameState.crate) {
                gameState.crate.wires = 0;
                gameState.crate.generators = 0;
            }
            gameState.meta.stage1CrateUnpacked = true;

            btnUnpackCrateStage1.disabled = true;
            btnUnpackCrateStage1.classList.add("hidden");

            writeLog("\uD83D\uDCE1 [LOG] UNPACKING COMPLETED: DC ASSETS\nLeyden Jar Banks mounted to cellar frame (+100J storage capacity each). Storage capacity deep, but passive generation is ZERO. System running entirely on imported static reserve. Energy levels bleeding down; manual crank drive or new power intake required.", "unlock");
        }

        enforceBoundaries();
        checkStage1OpeningCrisis();
        renderUI();
    });
}

// === STAGE 1: COPPER WIRE FORGING ===
const btnForgeStage1 = document.getElementById("btn-forge");
if (btnForgeStage1) {
    btnForgeStage1.addEventListener("click", (event) => {
        if (gameState.meta.currentStage !== 1) return;

        // Prevent Stage 0's #btn-forge click listener from firing a second time during Stage 1
        event.stopImmediatePropagation();

        if (!gameState.meta.stage1CrateUnpacked) return;

        const forgeCostJoules = 10;
        const forgeGainWiring = 1;

        if (gameState.resources.joules < forgeCostJoules) {
            writeLog("Insufficient Joules to forge copper wiring (requires 10 Joules).", "warning");
            renderUI();
            return;
        }

        if (gameState.resources.wiring >= gameState.caps.wireStorageCap) {
            writeLog("Wire storage capacity reached (100/100). Cannot forge additional wiring.", "warning");
            renderUI();
            return;
        }

        gameState.resources.joules -= forgeCostJoules;
        gameState.resources.wiring += forgeGainWiring;

        enforceBoundaries();
        writeFlavorLog("forgeWire", "action");
        checkStage1OpeningCrisis();
        renderUI();
    }, true);
}

// === STAGE 1: RETROFIT FLUME WHEEL CLICK ACTION ===
const btnRetrofitFlumeStage1 = document.getElementById("btn-retrofit-flume-wheel");
if (btnRetrofitFlumeStage1) {
    btnRetrofitFlumeStage1.addEventListener("click", () => {
        if (gameState.meta.currentStage !== 1) return;
        if (!gameState.meta.stage1FlumeWheelUnlocked) return;
        if (gameState.meta.flumeRetrofitActive || gameState.meta.flumeRetrofitCompleted || gameState.meta.flumeWheelActive) return;

        const retrofitCostWiring = 100;
        if ((gameState.resources.wiring || 0) < retrofitCostWiring) {
            writeLog("Insufficient Wiring to retrofit Flume Wheel (requires 100 Wiring).", "warning");
            renderUI();
            return;
        }

        gameState.resources.wiring -= retrofitCostWiring;
        gameState.meta.flumeRetrofitActive = true;
        gameState.meta.flumeRetrofitRemaining = 30;
        gameState.meta.flumeRetrofitCompleted = false;

        btnRetrofitFlumeStage1.disabled = true;
        btnRetrofitFlumeStage1.style.opacity = "0.85";
        btnRetrofitFlumeStage1.innerHTML = '<span class="btn-text">[ Retrofitting Flume... 30s ]</span><span class="btn-subtext">Hydro intake coupling in progress — 30s remaining</span>';

        enforceBoundaries();
        writeLog("\u26A0\uFE0F [SYSTEM] Dropping iron intake vanes into Hudson current (30s). Heavy shaft vibration building. Push remaining Wardenclyffe gear to redline before coupling!", "system");
        renderUI();
    });
}

// === STAGE 1: FLUME GATE MODE BUTTON ACTIONS ===
const btnGateRestrictedStage1 = document.getElementById("btn-gate-restricted");
const btnGateNominalStage1 = document.getElementById("btn-gate-nominal");
const btnGateWideOpenStage1 = document.getElementById("btn-gate-wide-open");

function setStage1FlumeGateMode(nextMode) {
    if (gameState.meta.currentStage !== 1 || !gameState.meta.hydroOnline || !gameState.meta.flumeGateUnlocked) return;

    const prevMode = gameState.meta.flumeGateMode;
    gameState.meta.flumeGateMode = nextMode;
    gameState.meta.siltDragAccumulator = 0;

    if (prevMode === "WIDE_OPEN" && nextMode !== "WIDE_OPEN") {
        gameState.meta.siltChoked = false;
    }

    renderUI();
}

if (btnGateRestrictedStage1) {
    btnGateRestrictedStage1.addEventListener("click", () => {
        setStage1FlumeGateMode("RESTRICTED");
    });
}

if (btnGateNominalStage1) {
    btnGateNominalStage1.addEventListener("click", () => {
        setStage1FlumeGateMode("NOMINAL");
    });
}

if (btnGateWideOpenStage1) {
    btnGateWideOpenStage1.addEventListener("click", () => {
        setStage1FlumeGateMode("WIDE_OPEN");
    });
}

// === STAGE 1: CLEAR INTAKE GRATES ACTION ===
const btnClearGratesStage1 = document.getElementById("btn-clear-grates");
if (btnClearGratesStage1) {
    btnClearGratesStage1.addEventListener("click", () => {
        if (gameState.meta.currentStage !== 1) return;
        if (!gameState.meta.hydroOnline) return;
        if ((gameState.meta.clearGratesCooldown || 0) > 0) return;

        const currentRpm = gameState.meta.shaftRpm || 0;
        const wasChoked = Boolean(gameState.meta.siltChoked);

        if (currentRpm < 120) {
            gameState.meta.shaftRpm = Math.min(120, currentRpm + 6);
        }
        gameState.meta.clearGratesCooldown = 1;

        if (wasChoked) {
            gameState.meta.siltChoked = false;
            writeLog("\u26A1 [SYSTEM] Intake grates cleared. Flume blockage flushed.", "system");
        }

        writeFlavorLog("clearGrates", "action");

        if (!gameState.meta.flumeGateUnlocked && gameState.meta.shaftRpm >= 60) {
            gameState.meta.flumeGateUnlocked = true;
            writeLog("\u26A1 [UNLOCK] Iron sluice gears freed from river silt. [ FLUME GATE CONTROLS ] online. Regulate river surge against intake debris.", "unlock");
        }

        if (!gameState.meta.escalation100AlertFired && gameState.meta.shaftRpm >= 100) {
            gameState.meta.escalation100AlertFired = true;
            if (gameState.meta.stage0_ideologicalChoice === "A") {
                writeLog("\u26A0\uFE0F  [ALERT] Shaft at 100+ RPM!  Unconditioned AC surge howling through Millhouse rafters.  Telegraph lines humming across the valley.", "warning");
            } else {
                writeLog("\u26A0\uFE0F  [ALERT] Shaft at 100+ RPM!  Heavy DC load superheating temporary bus-bars.  Current density exceeding local containment.", "warning");
            }
        }

        renderUI();
    });
}

// === STAGE 1: HEAVY WIRE LOOM BUILD & OFF/ON CONTROLS ===
const btnBuildHeavyLoomStage1 = document.getElementById("btn-build-heavy-loom");
const btnHeavyLoomOffStage1 = document.getElementById("btn-heavy-loom-off");
const btnHeavyLoomOnStage1 = document.getElementById("btn-heavy-loom-on");

if (btnBuildHeavyLoomStage1) {
    btnBuildHeavyLoomStage1.addEventListener("click", () => {
        if (gameState.meta.currentStage !== 1) return;
        if (!gameState.meta.heavyLoomUnlocked || gameState.meta.heavyLoomBuilding || gameState.meta.heavyLoomBuilt) return;

        const requiredJoules = 120;
        const requiredWiring = 50;

        if ((gameState.resources.joules || 0) < requiredJoules || (gameState.resources.wiring || 0) < requiredWiring) {
            writeLog("Insufficient resources to build Heavy Wire Loom (requires 120 Joules and 50 Wiring).", "warning");
            renderUI();
            return;
        }

        gameState.resources.joules -= requiredJoules;
        gameState.resources.wiring -= requiredWiring;
        gameState.meta.heavyLoomBuilding = true;
        gameState.meta.heavyLoomBuildRemaining = 5;

        enforceBoundaries();
        writeLog("\u26A1 [SYSTEM] Coupling Heavy Wire Loom drawing bench to main shaft (5s)...", "system");
        renderUI();
    });
}

if (btnHeavyLoomOffStage1) {
    btnHeavyLoomOffStage1.addEventListener("click", () => {
        if (gameState.meta.currentStage !== 1 || !gameState.meta.heavyLoomBuilt) return;
        gameState.meta.heavyLoomActive = false;
        gameState.meta.heavyLoomProgress = 0;
        renderUI();
    });
}

if (btnHeavyLoomOnStage1) {
    btnHeavyLoomOnStage1.addEventListener("click", () => {
        if (gameState.meta.currentStage !== 1 || !gameState.meta.heavyLoomBuilt) return;

        const currentRpm = typeof gameState.meta.shaftRpm === "number" ? gameState.meta.shaftRpm : 0;
        const currentJoules = gameState.resources ? (gameState.resources.joules || 0) : 0;

        if (currentRpm <= 0) {
            gameState.meta.heavyLoomActive = false;
            gameState.meta.heavyLoomProgress = 0;
            writeLog("\u26A0\uFE0F [ALERT] Drive shaft stalled at 0 RPM! Heavy Wire Loom clutch disengaged and switched to OFF.", "warning");
            renderUI();
            return;
        }

        if (currentJoules < 20) {
            gameState.meta.heavyLoomActive = false;
            gameState.meta.heavyLoomProgress = 0;
            writeLog("\u26A0\uFE0F [ALERT] Bus-bar power depleted! Heavy Wire Loom tripped offline and switched to OFF.", "warning");
            renderUI();
            return;
        }

        gameState.meta.heavyLoomActive = true;
        renderUI();
    });
}

// === STAGE 1 FORK 2 LOGIC ===
function tickStage1Fork2() {
    if (!gameState.meta || gameState.meta.currentStage !== 1) return;

    const alreadyTriggered = Boolean(gameState.meta.stage1ForkTriggered);
    const isDecoding = Boolean(gameState.meta.stage1ForkDecoding);
    const choiceReady = Boolean(gameState.meta.stage1ForkChoiceReady);
    const chosenBranch = gameState.meta.stage1_forkChoice;

    if (!alreadyTriggered && !isDecoding && !choiceReady && !chosenBranch) {
        const gateUnlocked = Boolean(gameState.meta.flumeGateUnlocked);
        const loomBuilt = Boolean(gameState.meta.heavyLoomBuilt);
        const currentJoules = gameState.resources ? (gameState.resources.joules || 0) : 0;
        const currentWiring = gameState.resources ? (gameState.resources.wiring || 0) : 0;

        if (gateUnlocked && loomBuilt && currentJoules >= 1500 && currentWiring >= 150) {
            gameState.meta.stage1ForkTriggered = true;
            gameState.meta.stage1ForkDecoding = true;
            gameState.meta.stage1ForkDecodeTimer = 30;
            writeLog("\uD83D\uDCE1 [SIGNAL] High-frequency receiver locked onto northern relay. Decoding incoming transmission from Ithaca Gorge...", "system");
        }
        return;
    }

    if (gameState.meta.stage1ForkDecoding) {
        const nextTimer = (typeof gameState.meta.stage1ForkDecodeTimer === "number" && !isNaN(gameState.meta.stage1ForkDecodeTimer))
            ? gameState.meta.stage1ForkDecodeTimer - 1
            : 29;

        if (nextTimer <= 0) {
            gameState.meta.stage1ForkDecodeTimer = 0;
            gameState.meta.stage1ForkDecoding = false;
            gameState.meta.stage1ForkChoiceReady = true;
        } else {
            gameState.meta.stage1ForkDecodeTimer = nextTimer;
        }
    }
}

const FORK2_CONFIRMATION_LOGS = {
    AC_1: "\u26A1 [BRANCH LOCKED] Centralized Induction architecture selected. Roof lattice cleared for high-voltage step-up arrays.",
    AC_2: "\uD83D\uDCE1 [BRANCH LOCKED] Distributed River Mesh selected. Preparing submerged buoy chains to diffuse electromagnetic emissions.",
    DC_1: "\uD83D\uDD0B [BRANCH LOCKED] Subterranean Vault architecture selected. Bedrock cellar braced with draftsman's octet-truss framing.",
    DC_2: "\uD83D\uDD0C [BRANCH LOCKED] Municipal Grid Parasite selected. Tunneling concealed feeder taps toward Poughkeepsie streetlamp mains."
};

function selectStage1Fork2Choice(choiceId) {
    if (!gameState.meta || gameState.meta.currentStage !== 1) return;
    if (gameState.meta.stage1_forkChoice) return;
    if (!FORK2_CONFIRMATION_LOGS[choiceId]) return;

    const currentWiring = gameState.resources ? (gameState.resources.wiring || 0) : 0;
    if (currentWiring < 100) {
        return;
    }

    gameState.resources.wiring -= 100;
    gameState.meta.stage1_forkChoice = choiceId;
    gameState.meta.stage1ForkChoiceReady = false;

    enforceBoundaries();
    writeLog(FORK2_CONFIRMATION_LOGS[choiceId], "unlock");
    renderUI();
}

const btnFork2Ac1 = document.getElementById("btn-fork2-ac1");
const btnFork2Ac2 = document.getElementById("btn-fork2-ac2");
const btnFork2Dc1 = document.getElementById("btn-fork2-dc1");
const btnFork2Dc2 = document.getElementById("btn-fork2-dc2");

if (btnFork2Ac1) {
    btnFork2Ac1.addEventListener("click", () => selectStage1Fork2Choice("AC_1"));
}
if (btnFork2Ac2) {
    btnFork2Ac2.addEventListener("click", () => selectStage1Fork2Choice("AC_2"));
}
if (btnFork2Dc1) {
    btnFork2Dc1.addEventListener("click", () => selectStage1Fork2Choice("DC_1"));
}
if (btnFork2Dc2) {
    btnFork2Dc2.addEventListener("click", () => selectStage1Fork2Choice("DC_2"));
}

// === STAGE 1 FORK 2 BRANCH TECHS ===
const STAGE1_BRANCH_SPECS = {
    AC_1: {
        key: "AC_1",
        countKey: "inductionCoilCount",
        costJoules: 500,
        costWiring: 80,
        buildSeconds: 10,
        passiveJoulesPerSec: 15,
        joulesMaxBonus: 500,
        completeLog: "\u26A1 [SYSTEM] Heavy copper spools wound into step-up transformer cores and polarized. Induction Array online\u2014roof lattice humming."
    },
    AC_2: {
        key: "AC_2",
        countKey: "submergedBuoyCount",
        costJoules: 400,
        costWiring: 75,
        buildSeconds: 8,
        passiveJoulesPerSec: 8,
        joulesMaxBonus: 250,
        completeLog: "\uD83D\uDCE1 [SYSTEM] Waterproofed copper cable spooled out into the channel. Submerged Buoy Node anchored\u2014signal diffused into river current."
    },
    DC_1: {
        key: "DC_1",
        countKey: "accumulatorCellCount",
        costJoules: 600,
        costWiring: 90,
        buildSeconds: 10,
        passiveJoulesPerSec: 0,
        joulesMaxBonus: 1000,
        completeLog: "\uD83D\uDD0B [SYSTEM] Heavy copper bus-bars bolted to octet-truss framing and cells electro-formed. Accumulator Bank online (+1kJ capacity)."
    },
    DC_2: {
        key: "DC_2",
        countKey: "municipalTapCount",
        costJoules: 450,
        costWiring: 70,
        buildSeconds: 8,
        passiveJoulesPerSec: 5,
        joulesMaxBonus: 750,
        completeLog: "\uD83D\uDD0C [SYSTEM] Concealed tap-line spliced into North Street municipal main and phase-matched. Edison's own grid now buffering our load."
    }
};

function startStage1BranchBuild(branchKey) {
    if (!gameState.meta || gameState.meta.currentStage !== 1) return;
    if (gameState.meta.stage1_forkChoice !== branchKey) return;
    if (gameState.meta.branchBuildActive) return;

    const spec = STAGE1_BRANCH_SPECS[branchKey];
    if (!spec) return;

    const currentJoules = gameState.resources ? (gameState.resources.joules || 0) : 0;
    const currentWiring = gameState.resources ? (gameState.resources.wiring || 0) : 0;

    if (currentJoules < spec.costJoules || currentWiring < spec.costWiring) {
        writeLog(`Insufficient resources to build ${branchKey} (requires ${spec.costJoules} Joules and ${spec.costWiring} Wiring).`, "warning");
        renderUI();
        return;
    }

    gameState.resources.joules -= spec.costJoules;
    gameState.resources.wiring -= spec.costWiring;
    gameState.meta.branchBuildActive = true;
    gameState.meta.branchBuildRemaining = spec.buildSeconds;
    gameState.meta.branchBuildTotal = spec.buildSeconds;
    gameState.meta.branchBuildKey = spec.key;

    enforceBoundaries();
    renderUI();
}

function tickStage1BranchTechs() {
    if (!gameState.meta || gameState.meta.currentStage !== 1) return;
    if (!gameState.meta.branchBuildActive) return;

    const remaining = (typeof gameState.meta.branchBuildRemaining === "number" && !isNaN(gameState.meta.branchBuildRemaining))
        ? gameState.meta.branchBuildRemaining - 1
        : 0;

    if (remaining > 0) {
        gameState.meta.branchBuildRemaining = remaining;
        return;
    }

    const activeKey = gameState.meta.branchBuildKey || gameState.meta.stage1_forkChoice;
    const spec = STAGE1_BRANCH_SPECS[activeKey];

    gameState.meta.branchBuildActive = false;
    gameState.meta.branchBuildRemaining = 0;
    gameState.meta.branchBuildTotal = 0;
    gameState.meta.branchBuildKey = null;

    if (spec) {
        gameState.meta[spec.countKey] = (gameState.meta[spec.countKey] || 0) + 1;
        gameState.caps.joulesMax = (gameState.caps.joulesMax || 100) + spec.joulesMaxBonus;
        enforceBoundaries();
        writeLog(spec.completeLog, "system");
    }
}

function getStage1BranchPassiveJoules() {
    if (!gameState.meta || gameState.meta.currentStage !== 1) return 0;

    const ac1Count = gameState.meta.inductionCoilCount || 0;
    const ac2Count = gameState.meta.submergedBuoyCount || 0;
    const dc2Count = gameState.meta.municipalTapCount || 0;

    return (ac1Count * 15) + (ac2Count * 8) + (dc2Count * 5);
}

function getStage1DcLoomDrag() {
    const accumulators = (gameState.meta && typeof gameState.meta.accumulatorCellCount === "number")
        ? gameState.meta.accumulatorCellCount
        : 0;
    return Math.max(0, 1 - (0.25 * accumulators));
}

const btnBranchAc1Stage1 = document.getElementById("btn-branch-ac1");
const btnBranchAc2Stage1 = document.getElementById("btn-branch-ac2");
const btnBranchDc1Stage1 = document.getElementById("btn-branch-dc1");
const btnBranchDc2Stage1 = document.getElementById("btn-branch-dc2");

if (btnBranchAc1Stage1) {
    btnBranchAc1Stage1.addEventListener("click", () => startStage1BranchBuild("AC_1"));
}
if (btnBranchAc2Stage1) {
    btnBranchAc2Stage1.addEventListener("click", () => startStage1BranchBuild("AC_2"));
}
if (btnBranchDc1Stage1) {
    btnBranchDc1Stage1.addEventListener("click", () => startStage1BranchBuild("DC_1"));
}
if (btnBranchDc2Stage1) {
    btnBranchDc2Stage1.addEventListener("click", () => startStage1BranchBuild("DC_2"));
}

