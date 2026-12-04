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
            gameState.meta.hydroOnline = false;
            gameState.meta.shaftRpm = 0;
            gameState.meta.siltDecayAccumulator = 0;
            gameState.meta.clearGratesCooldown = 0;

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

// === STAGE 1: CLEAR INTAKE GRATES ACTION ===
const btnClearGratesStage1 = document.getElementById("btn-clear-grates");
if (btnClearGratesStage1) {
    btnClearGratesStage1.addEventListener("click", () => {
        if (gameState.meta.currentStage !== 1) return;
        if (!gameState.meta.hydroOnline) return;
        if ((gameState.meta.clearGratesCooldown || 0) > 0) return;

        const currentRpm = gameState.meta.shaftRpm || 0;
        if (currentRpm >= 120) return;

        gameState.meta.shaftRpm = Math.min(120, currentRpm + 6);
        gameState.meta.clearGratesCooldown = 1;

        writeFlavorLog("clearGrates", "action");
        renderUI();
    });
}