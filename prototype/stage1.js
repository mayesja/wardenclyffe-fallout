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
            gameState.meta.stage1_attackTimer = 90;
            gameState.meta.stage1_genPauseTimer = 0;
            gameState.meta.stage1_jpsDebuffTimer = 0;
            gameState.meta.stage1_jpsDebuffPct = 0;
            gameState.meta.stage1_wpsDebuffTimer = 0;
            gameState.meta.stage1_wpsDebuffPct = 0;
            gameState.meta.stage1_capDebuffTimer = 0;
            gameState.meta.stage1_capDebuffPct = 0;
            gameState.meta.sparkGapGridCount = 0;
            gameState.meta.acousticChokeCount = 0;
            gameState.meta.bedrockShieldCount = 0;
            gameState.meta.phaseShifterCount = 0;
            gameState.meta.defenseBuildActive = false;
            gameState.meta.defenseBuildRemaining = 0;
            gameState.meta.defenseBuildTotal = 0;
            gameState.meta.defenseBuildKey = null;
            gameState.meta.stage1_migrationPrepared = false;
            gameState.meta.stage1_ithacaDispatchTriggered = false;
            gameState.meta.stage1_ithacaDispatchActive = false;
            gameState.meta.crateWiring = 0;
            gameState.meta.crateSchematicsPacked = false;
            gameState.meta.cratePortableDrive = null;
            gameState.meta.stage1_poughkeepsieLeftUnprotected = false;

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

// === STAGE 1 TRUST ATTACKS & DEBUFFS ===
const STAGE1_TRUST_ATTACK_INTERVAL_BASE = 90;
const STAGE1_GEN_PAUSE_DURATION = 10;
const STAGE1_DEBUFF_DURATION = 20;

const STAGE1_TRUST_ATTACK_POOLS = {
    AC_1: [
        "\u26A0\uFE0F [RAID] Directional receivers tracked tower arcs! Immediate wire loss; generation & loom slowed!",
        "\u26A0\uFE0F [RAID] Galvanometer sweep locked onto roof lattice! Wire lost; output & loom throttled!",
        "\u26A0\uFE0F [RAID] High-frequency raid hit transformer coils! Wire stock cut; generation & wiring slowed!"
    ],
    AC_2: [
        "\u26A0\uFE0F [RAID] River dredger dragged buoy lines! Immediate Joule loss & RPM dropped\u2014check intake grates!",
        "\u26A0\uFE0F [RAID] Grappling chains snagged channel buoys! Joules lost & drive RPM slowed down!",
        "\u26A0\uFE0F [RAID] Trust patrol boat swept the river bottom! Stored charge cut & RPM dragged down!"
    ],
    DC_1: [
        "\u26A0\uFE0F [RAID] Cellar hatch forced by Trust crew! Wire stolen & vault storage damaged.",
        "\u26A0\uFE0F [RAID] Saboteurs hit bedrock vault doors! Wire taken; storage capacity reduced.",
        "\u26A0\uFE0F [RAID] Break-in attempt at cellar bulkheads! Wire stock cut & vault capacity reduced."
    ],
    DC_2: [
        "\u26A0\uFE0F [RAID] Edison linemen auditing streetlamp mains! Power generation slowed; storage capacity lost!",
        "\u26A0\uFE0F [RAID] Municipal load trace hit feeder taps! Power lost; grid sink & output slowed!",
        "\u26A0\uFE0F [RAID] Grid inspectors probing lamp circuits! Stored charge cut; power output slowed!"
    ]
};

function getStage1TrustAttackInterval() {
    const meta = gameState.meta || {};
    const stackedCountermeasures = (meta.sparkGapGridCount || 0)
        + (meta.acousticChokeCount || 0)
        + (meta.phaseShifterCount || 0);
    return STAGE1_TRUST_ATTACK_INTERVAL_BASE + (20 * stackedCountermeasures);
}

function getStage1Ac1DebuffDuration() {
    const meta = gameState.meta || {};
    const sparkCount = meta.sparkGapGridCount || 0;
    return Math.max(0, 20 - (5 * sparkCount));
}

function getStage1Ac1DebuffMagnitudes() {
    const meta = gameState.meta || {};
    const sparkCount = meta.sparkGapGridCount || 0;
    if (sparkCount <= 0) {
        return { jpsPct: 0.50, wpsPct: 0.25 };
    }
    const extraUnits = sparkCount - 1;
    return {
        jpsPct: Math.max(0, 0.25 - (0.05 * extraUnits)),
        wpsPct: Math.max(0, 0.10 - (0.025 * extraUnits))
    };
}

function getStage1Dc1CapDebuffPct() {
    const meta = gameState.meta || {};
    const shieldCount = meta.bedrockShieldCount || 0;
    return Math.max(0, 0.50 - (0.10 * shieldCount));
}

function isStage1GenPaused() {
    if (!gameState.meta || gameState.meta.currentStage !== 1) return false;
    return (typeof gameState.meta.stage1_genPauseTimer === "number" && gameState.meta.stage1_genPauseTimer > 0);
}

function getStage1EffectiveJoulesMax() {
    const baseMax = (gameState.caps && typeof gameState.caps.joulesMax === "number")
        ? gameState.caps.joulesMax
        : 2000;

    if (!gameState.meta || gameState.meta.currentStage !== 1) return baseMax;

    const guardedBaseMax = (gameState.meta.flumeRetrofitCompleted || gameState.meta.hydroOnline)
        ? Math.max(2000, baseMax)
        : baseMax;

    const capTimer = gameState.meta.stage1_capDebuffTimer || 0;
    const capPct = gameState.meta.stage1_capDebuffPct || 0;

    if (capTimer > 0 && capPct > 0) {
        const mult = Math.max(0, 1 - capPct);
        return Math.max(0, Math.floor(guardedBaseMax * mult));
    }

    return guardedBaseMax;
}

function getStage1EffectivePassiveJoules() {
    if (!gameState.meta || gameState.meta.currentStage !== 1) return 0;
    if (isStage1GenPaused()) return 0;

    let rawPassive = 0;
    if (gameState.meta.hydroOnline) {
        const currentRpm = Math.max(0, Math.min(120, gameState.meta.shaftRpm || 0));
        rawPassive = (currentRpm / 120) * 60;
    } else if (gameState.meta.flumeWheelActive) {
        rawPassive = 50;
    } else if (gameState.meta.stage0_ideologicalChoice === "A" && gameState.meta.stage1CrateUnpacked) {
        const acGens = (gameState.structures && gameState.structures.acGenerators) ? gameState.structures.acGenerators : 0;
        rawPassive = acGens * 5;
    }

    if (typeof getStage1BranchPassiveJoules === "function") {
        rawPassive += getStage1BranchPassiveJoules();
    }

    const jpsTimer = gameState.meta.stage1_jpsDebuffTimer || 0;
    const jpsPct = gameState.meta.stage1_jpsDebuffPct || 0;
    if (jpsTimer > 0 && jpsPct > 0) {
        rawPassive = rawPassive * Math.max(0, 1 - jpsPct);
    }

    return rawPassive;
}

function getStage1EffectiveLoomProgressPerTick(clampedRpm) {
    const safeRpm = Math.max(0, Math.min(120, typeof clampedRpm === "number" ? clampedRpm : (gameState.meta.shaftRpm || 0)));
    let step = safeRpm / 120;

    if (gameState.meta && gameState.meta.currentStage === 1) {
        const wpsTimer = gameState.meta.stage1_wpsDebuffTimer || 0;
        const wpsPct = gameState.meta.stage1_wpsDebuffPct || 0;
        if (wpsTimer > 0 && wpsPct > 0) {
            step = step * Math.max(0, 1 - wpsPct);
        }
    }

    return step;
}

function executeStage1TrustAttack(branchKey) {
    const pool = STAGE1_TRUST_ATTACK_POOLS[branchKey];
    if (!pool || pool.length === 0) return;

    const chosenLine = pool[Math.floor(Math.random() * pool.length)];
    writeLog(chosenLine, "warning");

    gameState.meta.stage1_genPauseTimer = STAGE1_GEN_PAUSE_DURATION;
    writeLog(`\u23F8\uFE0F [SYSTEM] Power generation paused for ${STAGE1_GEN_PAUSE_DURATION}s while station relays stabilize.`, "system");

    if (branchKey === "AC_1") {
        const currentWiring = gameState.resources.wiring || 0;
        const wireLoss = Math.floor(currentWiring * 0.25);
        gameState.resources.wiring = Math.max(0, currentWiring - wireLoss);

        const ac1Duration = getStage1Ac1DebuffDuration();
        const ac1Mags = getStage1Ac1DebuffMagnitudes();
        gameState.meta.stage1_jpsDebuffTimer = ac1Duration;
        gameState.meta.stage1_jpsDebuffPct = ac1Duration > 0 ? ac1Mags.jpsPct : 0;
        gameState.meta.stage1_wpsDebuffTimer = ac1Duration;
        gameState.meta.stage1_wpsDebuffPct = ac1Duration > 0 ? ac1Mags.wpsPct : 0;
    } else if (branchKey === "AC_2") {
        const currentJoules = gameState.resources.joules || 0;
        const jouleLoss = Math.floor(currentJoules * 0.25);
        gameState.resources.joules = Math.max(0, currentJoules - jouleLoss);

        const currentRpm = gameState.meta.shaftRpm || 0;
        const rpmLoss = Math.floor(currentRpm * 0.25);
        gameState.meta.shaftRpm = Math.max(0, currentRpm - rpmLoss);
    } else if (branchKey === "DC_1") {
        const currentWiring = gameState.resources.wiring || 0;
        const wireLoss = Math.floor(currentWiring * 0.25);
        gameState.resources.wiring = Math.max(0, currentWiring - wireLoss);

        gameState.meta.stage1_capDebuffTimer = STAGE1_DEBUFF_DURATION;
        gameState.meta.stage1_capDebuffPct = getStage1Dc1CapDebuffPct();
    } else if (branchKey === "DC_2") {
        const currentJoules = gameState.resources.joules || 0;
        const jouleLoss = Math.floor(currentJoules * 0.25);
        gameState.resources.joules = Math.max(0, currentJoules - jouleLoss);

        gameState.meta.stage1_capDebuffTimer = STAGE1_DEBUFF_DURATION;
        gameState.meta.stage1_capDebuffPct = 0.50;
        gameState.meta.stage1_jpsDebuffTimer = STAGE1_DEBUFF_DURATION;
        gameState.meta.stage1_jpsDebuffPct = 0.25;
    }

    enforceBoundaries();
}

function tickStage1TrustAttacks() {
    if (!gameState.meta || gameState.meta.currentStage !== 1) return;
    const branchKey = gameState.meta.stage1_forkChoice;
    if (!branchKey) return;

    if ((gameState.meta.stage1_genPauseTimer || 0) > 0) {
        gameState.meta.stage1_genPauseTimer = Math.max(0, gameState.meta.stage1_genPauseTimer - 1);
    }

    if ((gameState.meta.stage1_jpsDebuffTimer || 0) > 0) {
        gameState.meta.stage1_jpsDebuffTimer = Math.max(0, gameState.meta.stage1_jpsDebuffTimer - 1);
        if (gameState.meta.stage1_jpsDebuffTimer === 0) {
            gameState.meta.stage1_jpsDebuffPct = 0;
        }
    }

    if ((gameState.meta.stage1_wpsDebuffTimer || 0) > 0) {
        gameState.meta.stage1_wpsDebuffTimer = Math.max(0, gameState.meta.stage1_wpsDebuffTimer - 1);
        if (gameState.meta.stage1_wpsDebuffTimer === 0) {
            gameState.meta.stage1_wpsDebuffPct = 0;
        }
    }

    if ((gameState.meta.stage1_capDebuffTimer || 0) > 0) {
        gameState.meta.stage1_capDebuffTimer = Math.max(0, gameState.meta.stage1_capDebuffTimer - 1);
        if (gameState.meta.stage1_capDebuffTimer === 0) {
            gameState.meta.stage1_capDebuffPct = 0;
        }
    }

    const currentAttackTimer = (typeof gameState.meta.stage1_attackTimer === "number" && !isNaN(gameState.meta.stage1_attackTimer))
        ? gameState.meta.stage1_attackTimer
        : STAGE1_TRUST_ATTACK_INTERVAL_BASE;

    const nextAttackTimer = currentAttackTimer - 1;
    if (nextAttackTimer <= 0) {
        gameState.meta.stage1_attackTimer = getStage1TrustAttackInterval();
        executeStage1TrustAttack(branchKey);
    } else {
        gameState.meta.stage1_attackTimer = nextAttackTimer;
    }
}

// === STAGE 1 COUNTERMEASURES ===
const STAGE1_DEFENSE_SPECS = {
    AC_1: {
        key: "AC_1",
        buttonId: "btn-defense-ac1",
        label: "[ BUILD SPARK-GAP GRID ] (500J, 100W)",
        costJoules: 500,
        costWiring: 100,
        buildSeconds: 5,
        countKey: "sparkGapGridCount",
        completePool: [
            "\u26A1 [DEFENSE] Spark-Gap Perimeter Grid energized\u2014high-voltage arcs now guard the yard and lattice.",
            "\u26A1 [DEFENSE] Copper discharge gaps mounted around the perimeter\u2014ready to snap at intruders.",
            "\u26A1 [DEFENSE] Spark-Gap Grid humming along the outer fence line with sharp blue-white arcs."
        ]
    },
    AC_2: {
        key: "AC_2",
        buttonId: "btn-defense-ac2",
        label: "[ INSTALL ACOUSTIC CHOKES ] (250J, 200W)",
        costJoules: 250,
        costWiring: 200,
        buildSeconds: 5,
        countKey: "acousticChokeCount",
        completePool: [
            "\uD83D\uDCE1 [DEFENSE] Acoustic Dampening Chokes fitted to buoy lines\u2014harmonic hum muted in the current.",
            "\uD83D\uDCE1 [DEFENSE] Liquid-cooled chokes seated along the channel leads\u2014buoy resonance softened.",
            "\uD83D\uDCE1 [DEFENSE] Acoustic Chokes spliced into the river array\u2014submerged lines blend into the flow."
        ]
    },
    DC_1: {
        key: "DC_1",
        buttonId: "btn-defense-dc1",
        label: "[ LAY BEDROCK SHIELD ] (250J, 200W)",
        costJoules: 250,
        costWiring: 200,
        buildSeconds: 5,
        countKey: "bedrockShieldCount",
        completePool: [
            "\uD83D\uDD0B [DEFENSE] Bedrock Ground Shield anchored into cellar stone\u2014vault plates charged and grounded.",
            "\uD83D\uDD0B [DEFENSE] Heavy grounding plates bolted to the bedrock\u2014cellar bulkheads carry a sharp deterrent.",
            "\uD83D\uDD0B [DEFENSE] Bedrock Shield tied into deep earth\u2014subterranean vault doors guarded against pry bars."
        ]
    },
    DC_2: {
        key: "DC_2",
        buttonId: "btn-defense-dc2",
        label: "[ WIRE PHASE-SHIFTER ] (500J, 200W)",
        costJoules: 500,
        costWiring: 200,
        buildSeconds: 5,
        countKey: "phaseShifterCount",
        completePool: [
            "\uD83D\uDD0C [DEFENSE] Rotary Phase-Shifter spinning on feeder taps\u2014streetlamp draw shifts cleanly with load.",
            "\uD83D\uDD0C [DEFENSE] Phase-Shifter synced to municipal lines\u2014parasitic draw disguised inside city traffic.",
            "\uD83D\uDD0C [DEFENSE] Rotary Phase-Shifter chugging smoothly\u2014concealed lamp taps roll with the grid."
        ]
    }
};

const STAGE1_BRANCH_STRUCTURE_KEYS = {
    AC_1: "inductionCoilCount",
    AC_2: "submergedBuoyCount",
    DC_1: "accumulatorCellCount",
    DC_2: "municipalTapCount"
};

const STAGE1_BRANCH_DEFENSE_KEYS = {
    AC_1: "sparkGapGridCount",
    AC_2: "acousticChokeCount",
    DC_1: "bedrockShieldCount",
    DC_2: "phaseShifterCount"
};

function startStage1DefenseBuild(defenseKey) {
    if (!gameState.meta || gameState.meta.currentStage !== 1) return;
    if (gameState.meta.stage1_forkChoice !== defenseKey) return;
    if (gameState.meta.defenseBuildActive) return;

    const spec = STAGE1_DEFENSE_SPECS[defenseKey];
    if (!spec) return;

    const curJoules = gameState.resources ? (gameState.resources.joules || 0) : 0;
    const curWiring = gameState.resources ? (gameState.resources.wiring || 0) : 0;

    if (curJoules < spec.costJoules || curWiring < spec.costWiring) {
        return;
    }

    gameState.resources.joules -= spec.costJoules;
    gameState.resources.wiring -= spec.costWiring;
    gameState.meta.defenseBuildActive = true;
    gameState.meta.defenseBuildRemaining = spec.buildSeconds;
    gameState.meta.defenseBuildTotal = spec.buildSeconds;
    gameState.meta.defenseBuildKey = spec.key;

    enforceBoundaries();
    renderUI();
}

function tickStage1Defenses() {
    if (!gameState.meta || gameState.meta.currentStage !== 1) return;
    if (!gameState.meta.defenseBuildActive) return;

    const nextRemaining = (typeof gameState.meta.defenseBuildRemaining === "number" && !isNaN(gameState.meta.defenseBuildRemaining))
        ? gameState.meta.defenseBuildRemaining - 1
        : 0;

    if (nextRemaining > 0) {
        gameState.meta.defenseBuildRemaining = nextRemaining;
        return;
    }

    const activeKey = gameState.meta.defenseBuildKey || gameState.meta.stage1_forkChoice;
    const spec = STAGE1_DEFENSE_SPECS[activeKey];

    gameState.meta.defenseBuildActive = false;
    gameState.meta.defenseBuildRemaining = 0;
    gameState.meta.defenseBuildTotal = 0;
    gameState.meta.defenseBuildKey = null;

    if (spec) {
        gameState.meta[spec.countKey] = (gameState.meta[spec.countKey] || 0) + 1;
        if (Array.isArray(spec.completePool) && spec.completePool.length > 0) {
            const line = spec.completePool[Math.floor(Math.random() * spec.completePool.length)];
            writeLog(line, "unlock");
        }
    }
}

const btnDefenseAc1Stage1 = document.getElementById("btn-defense-ac1");
const btnDefenseAc2Stage1 = document.getElementById("btn-defense-ac2");
const btnDefenseDc1Stage1 = document.getElementById("btn-defense-dc1");
const btnDefenseDc2Stage1 = document.getElementById("btn-defense-dc2");

if (btnDefenseAc1Stage1) {
    btnDefenseAc1Stage1.addEventListener("click", () => startStage1DefenseBuild("AC_1"));
}
if (btnDefenseAc2Stage1) {
    btnDefenseAc2Stage1.addEventListener("click", () => startStage1DefenseBuild("AC_2"));
}
if (btnDefenseDc1Stage1) {
    btnDefenseDc1Stage1.addEventListener("click", () => startStage1DefenseBuild("DC_1"));
}
if (btnDefenseDc2Stage1) {
    btnDefenseDc2Stage1.addEventListener("click", () => startStage1DefenseBuild("DC_2"));
}

// === STAGE 1 SPOOFED ITHACA DISPATCH & CRATE ===
const STAGE1_ITHACA_SIGNAL_LOG = "\uD83D\uDCE1 [SIGNAL] Priority relay click on northern line. Decoding dispatch from Ithaca Gorge outpost...";
const STAGE1_ITHACA_DEPARTURE_LOG = "\u26A1 [SYSTEM] Light crate sealed with 20 wire & all schematics. Fixed river gear left behind; departing for Ithaca.";
const STAGE1_PASS1_FALLBACK_LOG = "\u26A1 [SYSTEM] Stage 1 departure complete. Ready for Stage 2 (Ithaca Gorge) module.";
const STAGE1_CRATE_WIRE_COST = 20;

if (typeof launchStage2 !== "function") {
    function launchStage2() {
        writeLog(STAGE1_PASS1_FALLBACK_LOG, "system");
    }
}

function isStage1DispatchReady() {
    if (!gameState || !gameState.meta || gameState.meta.currentStage !== 1) return false;
    const branchKey = gameState.meta.stage1_forkChoice;
    if (!branchKey) return false;

    const structKey = STAGE1_BRANCH_STRUCTURE_KEYS[branchKey];
    const defKey = STAGE1_BRANCH_DEFENSE_KEYS[branchKey];
    if (!structKey || !defKey) return false;

    const structCount = gameState.meta[structKey] || 0;
    const defCount = gameState.meta[defKey] || 0;

    return structCount >= 2 && defCount >= 2;
}

function isStage1TestWinReady() {
    return isStage1DispatchReady();
}

function checkStage1IthacaDispatchTrigger() {
    if (!gameState || !gameState.meta || gameState.meta.currentStage !== 1) return;
    if (gameState.meta.stage1_ithacaDispatchTriggered) return;
    if (!isStage1DispatchReady()) return;

    gameState.meta.stage1_ithacaDispatchTriggered = true;
    gameState.meta.stage1_ithacaDispatchActive = true;
    writeLog(STAGE1_ITHACA_SIGNAL_LOG, "system");
}

function packStage1IthacaCrate() {
    if (!gameState || !gameState.meta || gameState.meta.currentStage !== 1) return;
    if (!isStage1DispatchReady()) return;
    if (gameState.meta.stage1_migrationPrepared) return;

    const currentWiring = gameState.resources ? (gameState.resources.wiring || 0) : 0;
    if (currentWiring < STAGE1_CRATE_WIRE_COST) {
        return;
    }

    gameState.resources.wiring = currentWiring - STAGE1_CRATE_WIRE_COST;
    gameState.meta.crateWiring = STAGE1_CRATE_WIRE_COST;
    gameState.meta.crateSchematicsPacked = true;
    gameState.meta.cratePortableDrive = "hand_crank_dynamo";
    gameState.meta.stage1_poughkeepsieLeftUnprotected = true;
    gameState.meta.stage1_migrationPrepared = true;
    gameState.meta.stage1_ithacaDispatchActive = false;

    enforceBoundaries();
    writeLog(STAGE1_ITHACA_DEPARTURE_LOG, "system");
    renderUI();

    if (typeof launchStage2 === "function") {
        launchStage2();
    }
}

const btnPackIthacaCrateStage1 = document.getElementById("btn-pack-ithaca-crate");
if (btnPackIthacaCrateStage1) {
    btnPackIthacaCrateStage1.addEventListener("click", () => {
        packStage1IthacaCrate();
    });
}