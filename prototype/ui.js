// ==========================================
// === SECTION 1: DOM ELEMENT SELECTORS ===
// ==========================================
// Links all HTML elements by their ID once at startup so the game doesn't have to search the page repeatedly.

const elJoules = document.getElementById("stat-joules");
const elMaxJoules = document.getElementById("stat-max-joules");
const elWiring = document.getElementById("stat-wiring");
const elMachines = document.getElementById("stat-machines");
const elDynamicLabel = document.getElementById("dynamic-stat-label");
const elGridStatus = document.getElementById("grid-status");
const elTerminalLog = document.getElementById("terminal-log");
const elAlertBanner = document.getElementById("alert-banner");
const elAlertText = document.getElementById("alert-text");

// Cache Panels and Structural Buttons
const btnCrank = document.getElementById("btn-crank");
const btnForge = document.getElementById("btn-forge");
const btnBuildLoom = document.getElementById("btn-build-loom");
const btnOvercharge = document.getElementById("btn-overcharge");
const btnBuildTurbine = document.getElementById("btn-build-turbine");
const btnBuildAcGen = document.getElementById("btn-build-ac-gen");
const btnBuildLeyden = document.getElementById("btn-build-leyden");
const btnBuildFaraday = document.getElementById("btn-build-faraday");
const btnBuildJunction = document.getElementById("btn-build-junction");
const btnChoiceAC = document.getElementById("btn-choiceAC");
const btnChoiceDC = document.getElementById("btn-choiceDC");

const panelWarehouse = document.getElementById("panel-warehouse");
const btnExpandWarehouse = document.getElementById("btn-expand-warehouse");
const warehouseTimer = document.getElementById("warehouse-timer");
const warehouseTimeRemaining = document.getElementById("warehouse-time-remaining");
const warehouseCostReadout = document.getElementById("warehouse-cost-readout");
const warehouseDesc = document.getElementById("warehouse-desc");
const panelOverchargeDepleted = document.getElementById("panel-overcharge-depleted");

// Loom Speed Upgrade Controls
const panelLoomUpgrade = document.getElementById("panel-loom-upgrade");
const btnUpgradeLoom = document.getElementById("btn-upgrade-loom");
const loomUpgradeLabel = document.getElementById("loom-upgrade-label");
const loomUpgradeSubtext = document.getElementById("loom-upgrade-subtext");
const panelLoomControls = document.getElementById("panel-loom-controls");
const btnRepairLoom = document.getElementById("btn-repair-loom");
const panelMorseEncounter = document.getElementById("stage0-ideological-choice");

// Step 2 Expedition Crate DOM Cache References
const panelTransportCrate = document.getElementById("panel-transport-crate");
const crateBranchLabel = document.getElementById("crate-branch-label");
const crateWireStatus = document.getElementById("crate-wire-status");
const crateGenStatus = document.getElementById("crate-gen-status");
const btnPackWire = document.getElementById("btn-pack-wire");
const btnPackGen = document.getElementById("btn-pack-gen");
const btnLaunchExpedition = document.getElementById("btn-launch-expedition");
const launchSubtext = document.getElementById("launch-subtext");

// Tension Buttons Group
const btnTensionOff = document.getElementById("btn-tension-off");
const btnTensionLow = document.getElementById("btn-tension-low");
const btnTensionMed = document.getElementById("btn-tension-med");
const btnTensionHigh = document.getElementById("btn-tension-high");
const elTensionDesc = document.getElementById("tension-description");
const elLoomRuntimeStatus = document.getElementById("loom-runtime-status");

// Informational Sub-banners
const bannerPassiveGen = document.getElementById("passive-generation-banner");
const bannerLoomStatus = document.getElementById("loom-status-banner");
const bannerThreatStatus = document.getElementById("threat-status-banner");
const bannerLogisticsBlocked = document.getElementById("banner-logistics-blocked");
const markerMorseDecoding = document.getElementById("marker-morse-decoding");
const markerDepartureMorseDecoding = document.getElementById("marker-departure-morse-decoding");
const markerGridBranch = document.getElementById("marker-grid-branch");
const markerVictory = document.getElementById("marker-victory");

// === STAGE 1 DOM ELEMENT SELECTORS ===
const stationTitle = document.getElementById("station-title");
const btnUnpackCrate = document.getElementById("btn-unpack-crate");
const btnRetrofitFlumeWheel = document.getElementById("btn-retrofit-flume-wheel");
const btnClearGrates = document.getElementById("btn-clear-grates");
const stage1Container = document.getElementById("stage-1-container");
const flumeGateControls = document.getElementById("flume-gate-controls");
const flumeGateModeLabel = document.getElementById("flume-gate-mode-label");
const btnGateRestricted = document.getElementById("btn-gate-restricted");
const btnGateNominal = document.getElementById("btn-gate-nominal");
const btnGateWideOpen = document.getElementById("btn-gate-wide-open");

// === STAGE 1 HEAVY WIRE LOOM DOM ELEMENT SELECTORS ===
const btnBuildHeavyLoom = document.getElementById("btn-build-heavy-loom");
const heavyLoomControls = document.getElementById("heavy-loom-controls");
const heavyLoomStatusLabel = document.getElementById("heavy-loom-status-label");
const btnHeavyLoomOff = document.getElementById("btn-heavy-loom-off");
const btnHeavyLoomOn = document.getElementById("btn-heavy-loom-on");

// === STAGE 1 FORK 2 CHOICE CARD SELECTORS ===
const stage1Fork2Card = document.getElementById("stage1-fork2-card");
const stage1Fork2Message = document.getElementById("stage1-fork2-message");
const btnFork2Ac1El = document.getElementById("btn-fork2-ac1");
const btnFork2Ac2El = document.getElementById("btn-fork2-ac2");
const btnFork2Dc1El = document.getElementById("btn-fork2-dc1");
const btnFork2Dc2El = document.getElementById("btn-fork2-dc2");

// === STAGE 1 FORK 2 BRANCH BUILD BUTTON SELECTORS ===
const btnBranchAc1El = document.getElementById("btn-branch-ac1");
const btnBranchAc2El = document.getElementById("btn-branch-ac2");
const btnBranchDc1El = document.getElementById("btn-branch-dc1");
const btnBranchDc2El = document.getElementById("btn-branch-dc2");

// === STAGE 1 COUNTERMEASURE & ITHACA DISPATCH SELECTORS ===
const btnDefenseAc1El = document.getElementById("btn-defense-ac1");
const btnDefenseAc2El = document.getElementById("btn-defense-ac2");
const btnDefenseDc1El = document.getElementById("btn-defense-dc1");
const btnDefenseDc2El = document.getElementById("btn-defense-dc2");
const stage1IthacaDispatchCard = document.getElementById("stage1-ithaca-dispatch-card");
const stage1IthacaDispatchHeader = document.getElementById("stage1-ithaca-dispatch-header");
const stage1IthacaDispatchBody = document.getElementById("stage1-ithaca-dispatch-body");
const btnPackIthacaCrateEl = document.getElementById("btn-pack-ithaca-crate");

// Footer Quick-stats readouts
const footJoules = document.getElementById("foot-joules");
const footWiring = document.getElementById("foot-wiring");
const footGeneration = document.getElementById("foot-generation");
const footMomentum = document.getElementById("foot-momentum");
const footLoom = document.getElementById("foot-loom");
const footThreat = document.getElementById("foot-threat");
const footDefenses = document.getElementById("foot-defenses");


// ==========================================
// === SECTION 2: TERMINAL LOGGING SYSTEM ===
// ==========================================
// Handles printing messages to the scrolling terminal box, stacking duplicate lines, and tracking scroll position.

// Injects a stylized line of status update text inside the central scrolling log box
function writeLog(text, type = "system") {
    // Ensure meta & uiState structures exist safely
    if (!gameState.meta) gameState.meta = {};
    if (!gameState.uiState) gameState.uiState = {};

    gameState.meta.lastTimestamp = Date.now();

    if (!elTerminalLog) return;

    // --- 1. USER-SCROLL RETENTION MEASUREMENT ---
    // Calculate distance from bottom before appending or modifying DOM elements (30px threshold)
    const scrollThreshold = 30;
    const isAtBottom = (elTerminalLog.scrollHeight - elTerminalLog.scrollTop - elTerminalLog.clientHeight) <= scrollThreshold;

    // --- 2. DEDUPLICATION / MESSAGE STACKING ---
    const isDuplicate = (text === gameState.uiState.lastLogText) && (type === gameState.uiState.lastLogClass) && gameState.uiState.lastLogElement;

    if (isDuplicate) {
        gameState.uiState.lastLogCount++;

        // Locate or create counter badge span element
        let counterBadge = gameState.uiState.lastLogElement.querySelector(".log-counter");
        if (!counterBadge) {
            counterBadge = document.createElement("span");
            counterBadge.className = "log-counter";
            gameState.uiState.lastLogElement.appendChild(counterBadge);
        }
        counterBadge.innerText = `[x${gameState.uiState.lastLogCount}]`;
    } else {
        // Increment log sequence ID only on brand-new message entries
        gameState.meta.logIncrementId = (gameState.meta.logIncrementId || 0) + 1;

        const entry = document.createElement("div");
        entry.className = `log-entry log-${type}`;
        entry.innerText = `[t+${gameState.meta.logIncrementId}] ${text}`;

        elTerminalLog.appendChild(entry);

        // Update tracking state for deduplication
        gameState.uiState.lastLogText = text;
        gameState.uiState.lastLogClass = type;
        gameState.uiState.lastLogCount = 1;
        gameState.uiState.lastLogElement = entry;
    }

    // --- 3. SCROLL POSITION EXECUTION ---
    if (isAtBottom) {
        elTerminalLog.scrollTop = elTerminalLog.scrollHeight;
    }

    // --- 4. VIEWPORT SCROLL ALERT BANNER TRIGGER ---
    const logBoundingRect = elTerminalLog.getBoundingClientRect();
    // Exclude routine system logs; only alert for critical events
    const isHighPriorityLog = (type === "warning" || type === "disaster" || type === "milestone" || type === "unlock");
    const activeSabotage = gameState.combat ? gameState.combat.underAttack : false;
    const activeMorseDecoding = (gameState.meta.morseTriggered && !gameState.meta.morseDecoded) || 
                                (gameState.meta.departureMorseTriggered && !gameState.meta.departureMorseDecoded);

    if (isHighPriorityLog && logBoundingRect.bottom < 0 && !activeSabotage && !activeMorseDecoding) {
        gameState.uiState.terminalScrolledOut = true;
    }
}

// Helper wrapper to output random atmospheric flavor strings from FLAVOR_POOLS
function writeFlavorLog(poolKey, logClass = "action") {
    const pool = FLAVOR_POOLS[poolKey];
    if (pool && pool.length > 0) {
        const randomIndex = Math.floor(Math.random() * pool.length);
        writeLog(pool[randomIndex], logClass);
    } else {
        writeLog(`Action recorded: ${poolKey}`, logClass);
    }
}

// Helper wrapper to output explicit narrative & story progression milestone strings
function writeStoryLog(text, logClass = "system") {
    writeLog(text, logClass);
}


// ==========================================
// === SECTION 3: VIEWPORT SCROLL & ALERT BANNER LISTENERS ===
// ==========================================
// Detects when the player scrolls away from the terminal and lets them tap the top banner to jump back.

window.addEventListener("scroll", () => {
    if (gameState.uiState.terminalScrolledOut) {
        const logBoundingRect = elTerminalLog.getBoundingClientRect();
        if (logBoundingRect.bottom >= 0) {
            gameState.uiState.terminalScrolledOut = false;
            renderUI();
        }
    }
});

elAlertBanner.addEventListener("click", () => {
    if (gameState.uiState.terminalScrolledOut) {
        gameState.uiState.terminalScrolledOut = false;
        elTerminalLog.scrollIntoView({ behavior: "smooth", block: "center" });
        renderUI();
    }
});


// ==========================================
// === SECTION 4: MASTER UI RENDERER ===
// ==========================================
// Reads the current gameState and updates every counter, panel, button state, and alert banner on screen.

function renderUI() {
    enforceBoundaries();

    // Standard Value Display Injections reading from gameState
    if (elJoules) elJoules.innerText = Math.floor(gameState.resources.joules);
    if (elWiring) elWiring.innerText = gameState.resources.wiring;
    
    if (footJoules) footJoules.innerText = `J: ${Math.floor(gameState.resources.joules)}`;
    if (footWiring) footWiring.innerText = `W: ${gameState.resources.wiring} / ${gameState.caps.wireStorageCap}`;

    // Update Header Station Title based on Current Stage
    if (stationTitle) {
        const stageTitles = {
            0: "▓▒░ WARDENCLYFFE FIELD STATION ░▒▓",
            1: "▓▒░ POUGHKEEPSIE FIELD STATION ░▒▓",
            2: "▓▒░ ITHACA FIELD STATION ░▒▓",
            3: "▓▒░ NIAGARA FALLS CORE STATION ░▒▓"
        };
        stationTitle.innerText = stageTitles[gameState.meta.currentStage] || stageTitles[0];
    }

    // === STAGE 1 POUGHKEEPSIE UI RENDERER ===
    if (gameState.meta.currentStage === 1) {
        const stage0IDs = [
            "btn-build-loom",
            "btn-build-turbine",
            "btn-overcharge",
            "btn-build-ac-gen",
            "btn-build-leyden",
            "btn-build-faraday",
            "btn-build-junction",
            "panel-warehouse",
            "panel-loom-controls",
            "panel-transport-crate",
            "stage0-ideological-choice",
            "marker-grid-branch",
            "marker-victory",
            "banner-logistics-blocked",
            "panel-overcharge-depleted"
        ];

        stage0IDs.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.add("hidden");
        });

        const footLoomEl = document.getElementById("foot-loom");
        if (footLoomEl) footLoomEl.classList.add("hidden");

        const s1Container = document.getElementById("stage-1-container");
        const s1UnpackBtn = document.getElementById("btn-unpack-crate");
        const s1ForgeBtn = document.getElementById("btn-forge");
        const s1FlumeBtn = document.getElementById("btn-retrofit-flume-wheel");
        const s1ClearGratesBtn = document.getElementById("btn-clear-grates");

        if (s1Container) s1Container.classList.remove("hidden");

        if (s1UnpackBtn) {
            if (!gameState.meta.stage1CrateUnpacked) {
                s1UnpackBtn.classList.remove("hidden");
                s1UnpackBtn.disabled = false;
                s1UnpackBtn.style.opacity = "1.0";
                s1UnpackBtn.className = "brass-btn btn-special";
                s1UnpackBtn.innerHTML = '<span class="btn-text">[ UNPACK EXPEDITION CRATE ]</span><span class="btn-subtext">Transfer stowed inventory to Poughkeepsie Station</span>';
            } else {
                s1UnpackBtn.disabled = true;
                s1UnpackBtn.classList.add("hidden");
            }
        }

        if (s1ForgeBtn) {
            if (gameState.meta.stage1CrateUnpacked) {
                s1ForgeBtn.classList.remove("hidden");
                const canAffordForge = gameState.resources.joules >= 10 && gameState.resources.wiring < gameState.caps.wireStorageCap;
                s1ForgeBtn.disabled = !canAffordForge;
                s1ForgeBtn.style.opacity = canAffordForge ? "1.0" : "0.35";
            } else {
                s1ForgeBtn.classList.add("hidden");
                s1ForgeBtn.disabled = true;
            }
        }

        // === STAGE 1 FLUME RETROFIT BUTTON & LIVE TIMER DISPLAY ===
        if (s1FlumeBtn) {
            if (!gameState.meta.stage1FlumeWheelUnlocked || gameState.meta.flumeRetrofitCompleted || gameState.meta.flumeWheelActive || gameState.meta.hydroOnline) {
                s1FlumeBtn.classList.add("hidden");
                s1FlumeBtn.disabled = true;
            } else if (gameState.meta.flumeRetrofitActive) {
                const remainingSecs = Math.max(1, gameState.meta.flumeRetrofitRemaining || 30);
                s1FlumeBtn.classList.remove("hidden");
                s1FlumeBtn.disabled = true;
                s1FlumeBtn.style.opacity = "0.85";
                s1FlumeBtn.innerHTML = `<span class="btn-text">[ Retrofitting Flume... ${remainingSecs}s ]</span><span class="btn-subtext">Hydro intake coupling in progress — ${remainingSecs}s remaining</span>`;
            } else {
                const has100Wiring = (gameState.resources.wiring || 0) >= 100;
                s1FlumeBtn.classList.remove("hidden");
                s1FlumeBtn.disabled = !has100Wiring;
                s1FlumeBtn.style.opacity = has100Wiring ? "1.0" : "0.35";
                s1FlumeBtn.innerHTML = '<span class="btn-text">[ RETROFIT FLUME WHEEL ]</span><span class="btn-subtext">Cost: 100 Wiring — 30s hydro coupling</span>';
            }
        }

        // === STAGE 1 CLEAR INTAKE GRATES BUTTON VISIBILITY & DIMMING ===
        const currentRpm = Math.max(0, Math.min(120, gameState.meta.shaftRpm || 0));
        const cooldownLeft = gameState.meta.clearGratesCooldown || 0;

        if (s1ClearGratesBtn) {
            if (gameState.meta.hydroOnline) {
                s1ClearGratesBtn.classList.remove("hidden");
                const isDimmedOrLocked = (cooldownLeft > 0) || (currentRpm >= 120);
                s1ClearGratesBtn.disabled = isDimmedOrLocked;
                s1ClearGratesBtn.style.opacity = isDimmedOrLocked ? "0.35" : "1";
            } else {
                s1ClearGratesBtn.classList.add("hidden");
                s1ClearGratesBtn.disabled = true;
                s1ClearGratesBtn.style.opacity = "1";
            }
        }

        // === STAGE 1 FLUME GATE CONTROLS VISIBILITY & ACTIVE STATE ===
        if (flumeGateControls) {
            if (gameState.meta.hydroOnline && gameState.meta.flumeGateUnlocked) {
                flumeGateControls.classList.remove("hidden");
                const activeMode = gameState.meta.flumeGateMode || "NOMINAL";

                if (flumeGateModeLabel) {
                    if (activeMode === "RESTRICTED") {
                        flumeGateModeLabel.innerText = gameState.meta.siltChoked ? "RESTRICTED (CHOKED)" : "RESTRICTED";
                    } else if (activeMode === "WIDE_OPEN") {
                        flumeGateModeLabel.innerText = gameState.meta.siltChoked ? "WIDE OPEN (CHOKED)" : "WIDE OPEN";
                    } else {
                        flumeGateModeLabel.innerText = gameState.meta.siltChoked ? "NOMINAL (CHOKED)" : "NOMINAL";
                    }
                }

                if (btnGateRestricted) {
                    const isActive = activeMode === "RESTRICTED";
                    btnGateRestricted.classList.toggle("active", isActive);
                    btnGateRestricted.style.opacity = isActive ? "1.0" : "0.75";
                }
                if (btnGateNominal) {
                    const isActive = activeMode === "NOMINAL";
                    btnGateNominal.classList.toggle("active", isActive);
                    btnGateNominal.style.opacity = isActive ? "1.0" : "0.75";
                }
                if (btnGateWideOpen) {
                    const isActive = activeMode === "WIDE_OPEN";
                    btnGateWideOpen.classList.toggle("active", isActive);
                    btnGateWideOpen.style.opacity = isActive ? "1.0" : "0.75";
                }
            } else {
                flumeGateControls.classList.add("hidden");
            }
        }

        // === STAGE 1 HEAVY WIRE LOOM BUILD BUTTON & OFF/ON CONTROLS ===
        const heavyLoomUnlocked = Boolean(gameState.meta.heavyLoomUnlocked);
        const heavyLoomBuilding = Boolean(gameState.meta.heavyLoomBuilding);
        const heavyLoomBuildRemaining = Math.max(0, gameState.meta.heavyLoomBuildRemaining || 0);
        const heavyLoomBuilt = Boolean(gameState.meta.heavyLoomBuilt);
        const heavyLoomActive = Boolean(gameState.meta.heavyLoomActive);

        if (btnBuildHeavyLoom) {
            if (heavyLoomUnlocked && !heavyLoomBuilt) {
                btnBuildHeavyLoom.classList.remove("hidden");
                if (heavyLoomBuilding) {
                    btnBuildHeavyLoom.disabled = true;
                    btnBuildHeavyLoom.style.opacity = "0.85";
                    btnBuildHeavyLoom.innerHTML = `<span class="btn-text">[ Building Heavy Loom... ${heavyLoomBuildRemaining}s ]</span><span class="btn-subtext">Coupling heavy wire drawing bench to drive shaft</span>`;
                } else {
                    const canAffordHeavyLoom = (gameState.resources.joules || 0) >= 120 && (gameState.resources.wiring || 0) >= 50;
                    btnBuildHeavyLoom.disabled = !canAffordHeavyLoom;
                    btnBuildHeavyLoom.style.opacity = canAffordHeavyLoom ? "1.0" : "0.35";
                    btnBuildHeavyLoom.innerHTML = '<span class="btn-text">[ BUILD HEAVY WIRE LOOM ] (120J, 50W)</span><span class="btn-subtext">Cost: 120 Joules + 50 Wiring — 5s build</span>';
                }
            } else {
                btnBuildHeavyLoom.classList.add("hidden");
                btnBuildHeavyLoom.disabled = true;
            }
        }

        if (heavyLoomControls) {
            if (heavyLoomBuilt) {
                heavyLoomControls.classList.remove("hidden");
                if (heavyLoomStatusLabel) {
                    heavyLoomStatusLabel.innerText = heavyLoomActive ? "HEAVY WIRE LOOM: ON" : "HEAVY WIRE LOOM: OFF";
                    heavyLoomStatusLabel.className = heavyLoomActive ? "status-online" : "text-danger";
                }
                if (btnHeavyLoomOff) {
                    const isOffActive = !heavyLoomActive;
                    btnHeavyLoomOff.classList.toggle("active", isOffActive);
                    btnHeavyLoomOff.style.opacity = isOffActive ? "1.0" : "0.75";
                }
                if (btnHeavyLoomOn) {
                    btnHeavyLoomOn.classList.toggle("active", heavyLoomActive);
                    btnHeavyLoomOn.style.opacity = heavyLoomActive ? "1.0" : "0.75";
                }
            } else {
                heavyLoomControls.classList.add("hidden");
            }
        }

        // === STAGE 1 FORK 2 CHOICE CARD RENDERER ===
        const fork2ChoiceReady = Boolean(gameState.meta.stage1ForkChoiceReady);
        const fork2LockedChoice = gameState.meta.stage1_forkChoice;
        const isPathAForFork2 = gameState.meta.stage0_ideologicalChoice === "A";
        const canAffordFork2 = (gameState.resources.wiring || 0) >= 100;

        if (stage1Fork2Card) {
            if (fork2ChoiceReady && !fork2LockedChoice) {
                stage1Fork2Card.classList.remove("hidden");

                if (stage1Fork2Message) {
                    stage1Fork2Message.innerText = isPathAForFork2
                        ? "POUGHKEEPSIE, WE READ YOUR RIVER HARMONICS. WE CAN SUPPLY STEP-UP TRANSFORMER PLANS TO MAXIMIZE YIELD, OR SILT-SHIELDED BUOY SPECS TO HIDE YOUR SIGNAL FROM TRUST GALVANOMETERS. CHOOSE YOUR ARCHITECTURE."
                        : "POUGHKEEPSIE, YOUR HYDRO-DRIVE OUTPUT IS OUTGROWING LOCAL CAPACITORS. A LOCAL DRAFTSMAN OFFERS OCTET-TRUSS SPECS TO CARVE A BEDROCK VAULT FOR LOCAL STORAGE, OR YOU CAN PATCH INTO EDISON'S STREETLAMP MAINS TO USE THE MUNICIPAL GRID AS YOUR SINK. CHOOSE YOUR ARCHITECTURE.";
                }

                if (btnFork2Ac1El) {
                    btnFork2Ac1El.classList.toggle("hidden", !isPathAForFork2);
                    btnFork2Ac1El.disabled = !canAffordFork2;
                    btnFork2Ac1El.style.opacity = canAffordFork2 ? "1.0" : "0.35";
                }
                if (btnFork2Ac2El) {
                    btnFork2Ac2El.classList.toggle("hidden", !isPathAForFork2);
                    btnFork2Ac2El.disabled = !canAffordFork2;
                    btnFork2Ac2El.style.opacity = canAffordFork2 ? "1.0" : "0.35";
                }
                if (btnFork2Dc1El) {
                    btnFork2Dc1El.classList.toggle("hidden", isPathAForFork2);
                    btnFork2Dc1El.disabled = !canAffordFork2;
                    btnFork2Dc1El.style.opacity = canAffordFork2 ? "1.0" : "0.35";
                }
                if (btnFork2Dc2El) {
                    btnFork2Dc2El.classList.toggle("hidden", isPathAForFork2);
                    btnFork2Dc2El.disabled = !canAffordFork2;
                    btnFork2Dc2El.style.opacity = canAffordFork2 ? "1.0" : "0.35";
                }
            } else {
                stage1Fork2Card.classList.add("hidden");
            }
        }

        // === STAGE 1 FORK 2 BRANCH BUILD BUTTONS ===
        const branchButtonConfigs = [
            {
                el: btnBranchAc1El,
                key: "AC_1",
                costJ: 500,
                costW: 80,
                defaultLabel: "[ ERECT INDUCTION COIL ARRAY ]",
                defaultSubtext: "(500J, 80W) \u00B7 +15 J/sec \u00B7 +500 max Joules"
            },
            {
                el: btnBranchAc2El,
                key: "AC_2",
                costJ: 400,
                costW: 75,
                defaultLabel: "[ DEPLOY SUBMERGED BUOY NODE ]",
                defaultSubtext: "(400J, 75W) \u00B7 +8 J/sec \u00B7 +250 max Joules"
            },
            {
                el: btnBranchDc1El,
                key: "DC_1",
                costJ: 600,
                costW: 90,
                defaultLabel: "[ ASSEMBLE ACCUMULATOR CELL ]",
                defaultSubtext: "(600J, 90W) \u00B7 +1000 max Joules \u00B7 Reduce loom drag"
            },
            {
                el: btnBranchDc2El,
                key: "DC_2",
                costJ: 450,
                costW: 70,
                defaultLabel: "[ SPLICE MUNICIPAL FEEDER TAP ]",
                defaultSubtext: "(450J, 70W) \u00B7 +5 J/sec \u00B7 +750 max Joules"
            }
        ];

        const isBranchBuilding = Boolean(gameState.meta.branchBuildActive);
        const buildingKey = gameState.meta.branchBuildKey;
        const buildSecsRemaining = Math.max(0, gameState.meta.branchBuildRemaining || 0);
        const curJoulesForBranch = gameState.resources ? (gameState.resources.joules || 0) : 0;
        const curWiringForBranch = gameState.resources ? (gameState.resources.wiring || 0) : 0;

        branchButtonConfigs.forEach(cfg => {
            if (!cfg.el) return;
            const isSelectedBranch = Boolean(fork2LockedChoice) && fork2LockedChoice === cfg.key;
            if (!isSelectedBranch) {
                cfg.el.classList.add("hidden");
                cfg.el.disabled = true;
                cfg.el.style.opacity = "0.35";
                return;
            }

            cfg.el.classList.remove("hidden");

            if (isBranchBuilding && buildingKey === cfg.key) {
                cfg.el.disabled = true;
                cfg.el.style.opacity = "0.35";
                cfg.el.innerHTML = `<span class="btn-text">${cfg.defaultLabel} \u2014 ${buildSecsRemaining}s</span><span class="btn-subtext">Construction in progress... ${buildSecsRemaining}s remaining</span>`;
            } else if (isBranchBuilding) {
                cfg.el.disabled = true;
                cfg.el.style.opacity = "0.35";
                cfg.el.innerHTML = `<span class="btn-text">${cfg.defaultLabel}</span><span class="btn-subtext">${cfg.defaultSubtext}</span>`;
            } else {
                const canAffordBranch = curJoulesForBranch >= cfg.costJ && curWiringForBranch >= cfg.costW;
                cfg.el.disabled = !canAffordBranch;
                cfg.el.style.opacity = canAffordBranch ? "1" : "0.35";
                cfg.el.innerHTML = `<span class="btn-text">${cfg.defaultLabel}</span><span class="btn-subtext">${cfg.defaultSubtext}</span>`;
            }
        });

        // === STAGE 1 COUNTERMEASURE BUILD BUTTONS ===
        const defenseButtonConfigs = [
            {
                el: btnDefenseAc1El,
                key: "AC_1",
                costJ: 500,
                costW: 100,
                defaultLabel: "[ BUILD SPARK-GAP GRID ]",
                defaultSubtext: "(500J, 100W) \u00B7 Slow attacks & reduce damage duration"
            },
            {
                el: btnDefenseAc2El,
                key: "AC_2",
                costJ: 250,
                costW: 200,
                defaultLabel: "[ INSTALL ACOUSTIC CHOKES ]",
                defaultSubtext: "(250J, 200W) \u00B7 Slow river patrol attacks"
            },
            {
                el: btnDefenseDc1El,
                key: "DC_1",
                costJ: 250,
                costW: 200,
                defaultLabel: "[ LAY BEDROCK SHIELD ]",
                defaultSubtext: "(250J, 200W) \u00B7 Reduce vault capacity loss"
            },
            {
                el: btnDefenseDc2El,
                key: "DC_2",
                costJ: 500,
                costW: 200,
                defaultLabel: "[ WIRE PHASE-SHIFTER ]",
                defaultSubtext: "(500J, 200W) \u00B7 Slow municipal line audits"
            }
        ];

        const isDefenseBuilding = Boolean(gameState.meta.defenseBuildActive);
        const defenseBuildingKey = gameState.meta.defenseBuildKey;
        const defenseSecsRemaining = Math.max(0, gameState.meta.defenseBuildRemaining || 0);
        const curJoulesForDefense = gameState.resources ? (gameState.resources.joules || 0) : 0;
        const curWiringForDefense = gameState.resources ? (gameState.resources.wiring || 0) : 0;

        defenseButtonConfigs.forEach(cfg => {
            if (!cfg.el) return;
            const showForBranch = Boolean(fork2LockedChoice) && fork2LockedChoice === cfg.key;
            if (!showForBranch) {
                cfg.el.classList.add("hidden");
                cfg.el.disabled = true;
                cfg.el.style.opacity = "0.35";
                return;
            }

            cfg.el.classList.remove("hidden");

            if (isDefenseBuilding && defenseBuildingKey === cfg.key) {
                cfg.el.disabled = true;
                cfg.el.style.opacity = "0.35";
                cfg.el.innerHTML = `<span class="btn-text">${cfg.defaultLabel} \u2014 ${defenseSecsRemaining}s</span><span class="btn-subtext">Building countermeasure... ${defenseSecsRemaining}s remaining</span>`;
            } else if (isDefenseBuilding) {
                cfg.el.disabled = true;
                cfg.el.style.opacity = "0.35";
                cfg.el.innerHTML = `<span class="btn-text">${cfg.defaultLabel}</span><span class="btn-subtext">${cfg.defaultSubtext}</span>`;
            } else {
                const canAffordDefense = curJoulesForDefense >= cfg.costJ && curWiringForDefense >= cfg.costW;
                cfg.el.disabled = !canAffordDefense;
                cfg.el.style.opacity = canAffordDefense ? "1" : "0.35";
                cfg.el.innerHTML = `<span class="btn-text">${cfg.defaultLabel}</span><span class="btn-subtext">${cfg.defaultSubtext}</span>`;
            }
        });

        // === STAGE 1 SPOOFED ITHACA DISPATCH TRIGGER & CARD RENDERER ===
        if (typeof checkStage1IthacaDispatchTrigger === "function") {
            checkStage1IthacaDispatchTrigger();
        }

        const dispatchActive = Boolean(gameState.meta.stage1_ithacaDispatchActive);
        const dispatchReady = (typeof isStage1DispatchReady === "function") ? isStage1DispatchReady() : false;
        const migrationPacked = Boolean(gameState.meta.stage1_migrationPrepared);
        const curWiringForCrate = gameState.resources ? (gameState.resources.wiring || 0) : 0;

        if (stage1IthacaDispatchCard) {
            if (dispatchActive && dispatchReady && !migrationPacked) {
                stage1IthacaDispatchCard.classList.remove("hidden");

                if (stage1IthacaDispatchHeader) {
                    stage1IthacaDispatchHeader.innerText = "\u25B8 INCOMING TRANSMISSION \u2014 ITHACA GORGE RELAY \u25C2";
                }
                if (stage1IthacaDispatchBody) {
                    stage1IthacaDispatchBody.innerText = "POUGHKEEPSIE \u2014 YOUR RIVER RIG IS RUNNING CLEAN. GORGE SITE NORTH IS PRIMED FOR ADVANCEMENT. PACK LIGHT WIRE AND BRING ALL TECH AND DEFENSE SCHEMATICS. HEAD NORTH AT ONCE.";
                }
                if (btnPackIthacaCrateEl) {
                    const has20Wiring = curWiringForCrate >= 20;
                    btnPackIthacaCrateEl.disabled = !has20Wiring;
                    btnPackIthacaCrateEl.style.opacity = has20Wiring ? "1" : "0.35";
                    btnPackIthacaCrateEl.innerHTML = '<span class="btn-text">[ PACK EXPEDITION CRATE ]</span><span class="btn-subtext">Requires 20 Wiring \u00B7 Seals schematics &amp; departures</span>';
                }
            } else {
                stage1IthacaDispatchCard.classList.add("hidden");
                if (btnPackIthacaCrateEl) {
                    btnPackIthacaCrateEl.disabled = true;
                }
            }
        }

        if (elMaxJoules) {
            elMaxJoules.classList.remove("hidden");
            elMaxJoules.innerText = `/ ${Math.floor(gameState.caps.joulesMax)}`;
        }

        // === STAGE 1 3RD STAT CARD & RPM COLOR STYLING ===
        if (elDynamicLabel && elMachines) {
            if (gameState.meta.hydroOnline) {
                elDynamicLabel.innerText = "PRIMARY HYDRO-DRIVE";
                elMachines.innerText = `${Math.round(currentRpm)} RPM`;

                const rpmRatio = currentRpm / 120;
                if (rpmRatio >= 0.75) {
                    elMachines.style.color = "#00f0ff";
                    elMachines.style.textShadow = "0 0 8px rgba(0, 240, 255, 0.65)";
                } else if (rpmRatio >= 0.25) {
                    elMachines.style.color = "";
                    elMachines.style.textShadow = "";
                } else {
                    elMachines.style.color = "#ff4d4d";
                    elMachines.style.textShadow = "none";
                }
            } else {
                elMachines.style.color = "";
                elMachines.style.textShadow = "";
                if (gameState.meta.flumeWheelActive) {
                    elDynamicLabel.innerText = "FLUME WHEEL";
                    elMachines.innerText = 1;
                } else if (gameState.meta.stage0_ideologicalChoice === "A") {
                    elDynamicLabel.innerText = "AC GENS";
                    elMachines.innerText = gameState.structures.acGenerators || 0;
                } else {
                    elDynamicLabel.innerText = "LEYDEN JARS";
                    elMachines.innerText = gameState.structures.leydenJars || 0;
                }
            }
        }

        // === STAGE 1 PASSIVE GENERATION & FOOTER MOMENTUM READOUT ===
        const branchPassiveRate = (typeof getStage1BranchPassiveJoules === "function") ? getStage1BranchPassiveJoules() : 0;
        const s1PassiveRate = (gameState.meta.hydroOnline
            ? Number(((currentRpm / 120) * 60).toFixed(1))
            : (gameState.meta.flumeWheelActive
                ? 50
                : ((gameState.meta.stage0_ideologicalChoice === "A" && gameState.meta.stage1CrateUnpacked)
                    ? ((gameState.structures.acGenerators || 0) * 5)
                    : 0))) + branchPassiveRate;

        if (footGeneration) {
            if (s1PassiveRate > 0) {
                footGeneration.classList.remove("hidden");
                footGeneration.innerText = `+${s1PassiveRate}J/s`;
                footGeneration.className = "text-special";
            } else {
                footGeneration.classList.add("hidden");
            }
        }

        if (footMomentum) {
            if (gameState.meta.hydroOnline) {
                const momentumPct = Math.round((currentRpm / 120) * 100);
                footMomentum.classList.remove("hidden");
                footMomentum.innerText = `MOMENTUM: ${momentumPct}%`;
            } else {
                footMomentum.classList.add("hidden");
                footMomentum.innerText = "";
            }
        }

        if (elGridStatus) {
            if (!gameState.meta.stage1CrateUnpacked) {
                elGridStatus.innerText = "CRATE SEALED";
                elGridStatus.className = "status-offline";
            } else if (gameState.meta.flumeRetrofitActive) {
                elGridStatus.innerText = "RETROFITTING HYDRO";
                elGridStatus.className = "status-offline";
            } else if (s1PassiveRate > 0) {
                elGridStatus.innerText = "OPERATIONAL POWERED";
                elGridStatus.className = "status-online";
            } else {
                elGridStatus.innerText = "STATIC RESERVE ONLY";
                elGridStatus.className = "status-offline";
            }
        }

        const stage1PauseSecs = Math.max(0, gameState.meta.stage1_genPauseTimer || 0);

        if (gameState.combat && gameState.combat.underAttack) {
            elAlertBanner.classList.remove("hidden");
            elAlertBanner.classList.remove("scroll-alert");
            elAlertBanner.style.backgroundColor = "var(--ember-red)";
            elAlertText.innerText = `\u26A0 SECURITY ALERT \u2014 EDISON SABOTAGE ACTIVE (${gameState.combat.attackCountdown || 10}s) \u26A0`;
        } else if (stage1PauseSecs > 0) {
            elAlertBanner.classList.remove("hidden");
            elAlertBanner.classList.remove("scroll-alert");
            elAlertBanner.style.backgroundColor = "var(--ember-red)";
            elAlertText.innerText = `\u26A0 SECURITY ALERT \u2014 EDISON SABOTAGE ACTIVE (${stage1PauseSecs}s) \u26A0`;
        } else if (gameState.meta.stage1_ithacaDispatchActive) {
            elAlertBanner.classList.remove("hidden");
            elAlertBanner.classList.remove("scroll-alert");
            elAlertBanner.style.backgroundColor = "var(--electric-cyan)";
            elAlertText.innerText = "\uD83D\uDCE1 \u25BANEW SIGNAL INCOMING";
        } else if (gameState.meta.stage1ForkDecoding) {
            const decodeSecs = (typeof gameState.meta.stage1ForkDecodeTimer === "number" && !isNaN(gameState.meta.stage1ForkDecodeTimer))
                ? gameState.meta.stage1ForkDecodeTimer
                : 30;
            elAlertBanner.classList.remove("hidden");
            elAlertBanner.classList.remove("scroll-alert");
            elAlertBanner.style.backgroundColor = "var(--electric-cyan)";
            elAlertText.innerText = `\uD83D\uDCE1 \u25B6NEW SIGNAL INCOMING (${decodeSecs}s)`;
        } else if (gameState.uiState && gameState.uiState.terminalScrolledOut) {
            elAlertBanner.classList.remove("hidden");
            elAlertBanner.classList.add("scroll-alert");
            elAlertBanner.style.backgroundColor = "";
            elAlertText.innerText = "\u25B6 NEW LOG ENTRY AVAILABLE \u2014 CLICK TO VIEW TERMINAL \u25C0";
        } else {
            elAlertBanner.classList.add("hidden");
            elAlertBanner.classList.remove("scroll-alert");
        }

        return;
    }

// === STAGE 2 ITHACA GORGE UI RENDERER ===
    if (gameState.meta.currentStage === 2) {
        const allStage0And1IDs = [
            "btn-forge",
            "btn-build-loom",
            "btn-build-turbine",
            "btn-overcharge",
            "btn-build-ac-gen",
            "btn-build-leyden",
            "btn-build-faraday",
            "btn-build-junction",
            "panel-warehouse",
            "panel-loom-controls",
            "panel-loom-upgrade",
            "panel-transport-crate",
            "stage0-ideological-choice",
            "marker-morse-decoding",
            "marker-departure-morse-decoding",
            "marker-grid-branch",
            "marker-victory",
            "banner-logistics-blocked",
            "panel-overcharge-depleted",
            "stage-1-container",
            "flume-gate-controls",
            "heavy-loom-controls",
            "stage1-fork2-card",
            "stage1-ithaca-dispatch-card"
        ];

        allStage0And1IDs.forEach(id => {
            const el = document.getElementById(id);
            if (el) el.classList.add("hidden");
        });

        if (footGeneration) {
            footGeneration.classList.add("hidden");
            footGeneration.innerText = "";
        }
        if (footMomentum) {
            footMomentum.classList.add("hidden");
            footMomentum.innerText = "";
        }
        if (footLoom) {
            footLoom.classList.add("hidden");
            footLoom.innerText = "";
        }
        if (footThreat) {
            footThreat.classList.add("hidden");
        }
        if (footDefenses) {
            footDefenses.classList.add("hidden");
            footDefenses.innerText = "";
        }

        const s2Container = document.getElementById("stage-2-container");
        if (s2Container) {
            s2Container.classList.remove("hidden");
        }

        if (btnCrank) {
            btnCrank.classList.remove("hidden");
            btnCrank.disabled = false;
            btnCrank.style.opacity = "1.0";
        }

        const effectiveMaxJ = (typeof getStage2EffectiveJoulesMax === "function")
            ? getStage2EffectiveJoulesMax()
            : Math.min(100, gameState.caps.joulesMax || 100);

        if (elMaxJoules) {
            elMaxJoules.classList.remove("hidden");
            elMaxJoules.innerText = `/ ${Math.floor(effectiveMaxJ)}`;
        }

        if (elDynamicLabel && elMachines) {
            elDynamicLabel.innerText = "CRANK CHARGE";
            elMachines.style.color = "";
            elMachines.style.textShadow = "";
            elMachines.innerText = `${Math.floor(gameState.meta.stage2_crankedJoules || 0)}J`;
        }

        if (elGridStatus) {
            if (gameState.meta.stage2_transceiverCrafted) {
                elGridStatus.innerText = "WIRELESS RELAY LIVE";
                elGridStatus.className = "status-online";
            } else if (gameState.meta.stage2_wirelessUnlocked) {
                elGridStatus.innerText = "TRANSCEIVER READY";
                elGridStatus.className = "status-online";
            } else {
                elGridStatus.innerText = "CRANK DYNAMO ONLY";
                elGridStatus.className = "status-offline";
            }
        }

        const s2CraftBtn = document.getElementById("btn-craft-radiowave-transceiver");
        const wirelessUnlocked = Boolean(gameState.meta.stage2_wirelessUnlocked);
        const transceiverCrafted = Boolean(gameState.meta.stage2_transceiverCrafted);
        const canAffordTransceiver = (gameState.resources.joules || 0) >= 30 && (gameState.resources.wiring || 0) >= 15;
        const canCraftNow = wirelessUnlocked && !transceiverCrafted && canAffordTransceiver;

        if (s2CraftBtn) {
            if (wirelessUnlocked) {
                s2CraftBtn.classList.remove("hidden");
                s2CraftBtn.disabled = !canCraftNow;
                s2CraftBtn.style.opacity = canCraftNow ? "1.0" : "0.35";
            } else {
                s2CraftBtn.classList.add("hidden");
                s2CraftBtn.disabled = true;
                s2CraftBtn.style.opacity = "0.35";
            }
        }

        if (gameState.uiState && gameState.uiState.terminalScrolledOut) {
            elAlertBanner.classList.remove("hidden");
            elAlertBanner.classList.add("scroll-alert");
            elAlertBanner.style.backgroundColor = "";
            elAlertText.innerText = "\u25B6 NEW LOG ENTRY AVAILABLE \u2014 CLICK TO VIEW TERMINAL \u25C0";
        } else {
            elAlertBanner.classList.add("hidden");
            elAlertBanner.classList.remove("scroll-alert");
        }

        return;
    }


    // Reset Stage 1 hydro, Heavy Wire Loom, Fork 2, countermeasures & milestone when outside Stage 1
    if (flumeGateControls) {
        flumeGateControls.classList.add("hidden");
    }
    if (heavyLoomControls) {
        heavyLoomControls.classList.add("hidden");
    }
    if (stage1Fork2Card) {
        stage1Fork2Card.classList.add("hidden");
    }
    if (btnBranchAc1El) btnBranchAc1El.classList.add("hidden");
    if (btnBranchAc2El) btnBranchAc2El.classList.add("hidden");
    if (btnBranchDc1El) btnBranchDc1El.classList.add("hidden");
    if (btnBranchDc2El) btnBranchDc2El.classList.add("hidden");
    if (btnDefenseAc1El) btnDefenseAc1El.classList.add("hidden");
    if (btnDefenseAc2El) btnDefenseAc2El.classList.add("hidden");
    if (btnDefenseDc1El) btnDefenseDc1El.classList.add("hidden");
    if (btnDefenseDc2El) btnDefenseDc2El.classList.add("hidden");
    if (stage1IthacaDispatchCard) {
        stage1IthacaDispatchCard.classList.add("hidden");
    }
    
    const s2ContainerOutside = document.getElementById("stage-2-container");
    if (s2ContainerOutside) {
        s2ContainerOutside.classList.add("hidden");
    }

    if (elMachines) {
        elMachines.style.color = "";
        elMachines.style.textShadow = "";
    }
    if (footMomentum) {
        footMomentum.classList.add("hidden");
        footMomentum.innerText = "";
    }


    // Always show the current energy storage ceiling layout
    if (elMaxJoules) {
        elMaxJoules.classList.remove("hidden");

        // DYNAMIC DESIGNATION RENDERER ASSET OVERRIDE
        if (gameState.meta.stage0_ideologicalChoice === "A") {
            elMaxJoules.innerText = "/ 150";
        } else if (gameState.meta.stage0_ideologicalChoice === "B" && gameState.structures.leydenJars > 0) {
            let currentMax = 100 + (gameState.structures.leydenJars * 100);
            elMaxJoules.innerText = `/ ${currentMax}`; 
        } else {
            elMaxJoules.innerText = "/ 100";
        }
    }

    // --- STAGE-BASED INTERFACE ROUTING ---
    if (gameState.meta.currentStage === 1) {
        // Explicitly force hide Stage 0 action buttons and panels when in Stage 1
        if (btnForge) btnForge.classList.add("hidden");
        if (btnBuildLoom) btnBuildLoom.classList.add("hidden");
        if (btnBuildTurbine) btnBuildTurbine.classList.add("hidden");
        if (btnOvercharge) btnOvercharge.classList.add("hidden");
        if (panelWarehouse) panelWarehouse.classList.add("hidden");
        if (panelLoomControls) panelLoomControls.classList.add("hidden");
        if (panelTransportCrate) panelTransportCrate.classList.add("hidden");
        if (btnBuildAcGen) btnBuildAcGen.classList.add("hidden");
        if (btnBuildLeyden) btnBuildLeyden.classList.add("hidden");
        if (btnBuildFaraday) btnBuildFaraday.classList.add("hidden");
        if (btnBuildJunction) btnBuildJunction.classList.add("hidden");

        // Ensure Stage 1 container & UNPACK CRATE button are visible
        if (stage1Container) stage1Container.classList.remove("hidden");
        if (btnUnpackCrate) btnUnpackCrate.classList.remove("hidden");
    } else {
        // Standard Stage 0 Visibility Triggers
        if (btnForge) {
            if (gameState.resources.joules >= 10 || gameState.resources.wiring > 0) {
                btnForge.classList.remove("hidden");
            }
        }
        
        if (btnBuildLoom) {
            if (gameState.resources.wiring >= 2 || gameState.structures.automatedLoom.built) {
                btnBuildLoom.classList.remove("hidden");
            }
        }
        
        if (btnBuildTurbine) {
            if (gameState.resources.wiring >= 3 || gameState.structures.turbines.count > 0) {
                btnBuildTurbine.classList.remove("hidden");
            }
        }

        if (gameState.meta.stage0_ideologicalChoice === "A" && gameState.resources.wiring >= 5 && !gameState.meta.capacitorOvercharged) {
            btnOvercharge.classList.remove("hidden");
        } else {
            btnOvercharge.classList.add("hidden");
        }
    }
    
    // Handle Logistics Spool-Rack Overflow Overload banners
    if (gameState.resources.wiring >= gameState.caps.wireStorageCap) {
        bannerLogisticsBlocked.classList.remove("hidden");
    } else {
        bannerLogisticsBlocked.classList.add("hidden");
    }
    // Toggle Warehouse Expansion Card Panel Visibility & Rack Progression
    if (gameState.structures.automatedLoom.built) {
        panelWarehouse.classList.remove("hidden");

        const currentRackTier = gameState.upgrades ? gameState.upgrades.rackTier : 0;
        if (currentRackTier >= 5 || gameState.caps.wireStorageCap >= 100) {
            // Permanently hide build expansion button and cost readout at max storage
            if (btnExpandWarehouse) btnExpandWarehouse.classList.add("hidden");
            if (warehouseCostReadout) warehouseCostReadout.classList.add("hidden");
            if (warehouseTimer) warehouseTimer.classList.add("hidden");
            if (warehouseDesc) warehouseDesc.innerText = "Wire spool rack logistics fully expanded (Maximum 100 Wires Storage Cap reached).";
        } else {
            const nextConfig = RACK_TIER_CONFIG[currentRackTier];

            // 1. Handle Active Global Build Cooldown Timer
            const activeJob = gameState.queues.constructionJobs[0];
            const isRackJob = activeJob && activeJob.id && activeJob.id.startsWith("RACK_TIER_");

            if (buildCooldownRemaining > 0 && isRackJob) {
                if (btnExpandWarehouse) {
                    btnExpandWarehouse.classList.remove("hidden");
                    btnExpandWarehouse.innerText = "CONSTRUCTING...";
                    btnExpandWarehouse.style.opacity = "0.5";
                    btnExpandWarehouse.disabled = true;
                }
                if (warehouseTimer) warehouseTimer.classList.remove("hidden");
                if (warehouseTimeRemaining) {
                    warehouseTimeRemaining.innerText = buildCooldownRemaining;
                }
            } else if (nextConfig) {
                // 2. Handle Idle Ready State
                if (warehouseTimer) warehouseTimer.classList.add("hidden");

                if (btnExpandWarehouse) {
                    btnExpandWarehouse.classList.remove("hidden");
                    btnExpandWarehouse.innerText = nextConfig.label;

                    const canAfford = gameState.resources.joules >= nextConfig.costJ;
                    btnExpandWarehouse.style.opacity = canAfford ? "1.0" : "0.35";
                    btnExpandWarehouse.disabled = !canAfford;
                }
                if (warehouseCostReadout) {
                    warehouseCostReadout.classList.remove("hidden");
                    warehouseCostReadout.innerText = nextConfig.subtext;
                }
            }
        }
    }

    // Render Dynamic Content in Machine Status counters depending on Branch choice in gameState
    if (gameState.meta.stage0_ideologicalChoice === null) {
        elMachines.innerText = Math.max(0, gameState.structures.turbines ? gameState.structures.turbines.count : 0);
    } else if (gameState.meta.stage0_ideologicalChoice === "A") {
        elDynamicLabel.innerText = "AC GENS";
        elMachines.innerText = gameState.structures.acGenerators || 0;
    } else if (gameState.meta.stage0_ideologicalChoice === "B") {
        elDynamicLabel.innerText = "TURBINES";
        elMachines.innerText = Math.max(0, gameState.structures.turbines ? gameState.structures.turbines.count : 0);
    }

    // Manage Loom Panel Control States & Snap Alert Flags
    if (gameState.structures.automatedLoom.built) {
        btnBuildLoom.classList.add("hidden");
        panelLoomControls.classList.remove("hidden");

        if (gameState.structures.automatedLoom.isBroken) {
            elLoomRuntimeStatus.innerText = "BROKEN/HALT";
            elLoomRuntimeStatus.className = "text-danger";
            btnRepairLoom.classList.remove("hidden");
        } else {
            const currentTension = gameState.structures.automatedLoom.tensionSetting;
            if (currentTension === "off") {
                elLoomRuntimeStatus.innerText = "STANDBY (OFF)";
                elLoomRuntimeStatus.className = "text-danger";
            } else {
                elLoomRuntimeStatus.innerText = `RUNNING (${LOOM_CONFIGS[currentTension].label})`;
                elLoomRuntimeStatus.className = "status-online";
            }
            btnRepairLoom.classList.add("hidden");
        }

        // Enforce Speed Button Lock States based on loomSpeedTier
        const loomTier = gameState.upgrades ? gameState.upgrades.loomSpeedTier : 1;
        if (btnTensionMed) btnTensionMed.disabled = (loomTier < 2);
        if (btnTensionHigh) btnTensionHigh.disabled = (loomTier < 3);

        // Highlight currently active tension state button and sync description
        const activeTension = gameState.structures.automatedLoom.tensionSetting || "off";
        
        if (btnTensionOff) btnTensionOff.classList.toggle("active", activeTension === "off");
        if (btnTensionLow) btnTensionLow.classList.toggle("active", activeTension === "low");
        if (btnTensionMed) btnTensionMed.classList.toggle("active", activeTension === "medium");
        if (btnTensionHigh) btnTensionHigh.classList.toggle("active", activeTension === "high");

        // Handle Loom Upgrade Button Visibility and Tiers
        if (loomTier >= 3) {
            if (panelLoomUpgrade) panelLoomUpgrade.classList.add("hidden");
        } else {
            if (panelLoomUpgrade) panelLoomUpgrade.classList.remove("hidden");
            const upgradeConfig = LOOM_UPGRADE_CONFIG[loomTier - 1];
            if (upgradeConfig) {
                if (loomUpgradeLabel) loomUpgradeLabel.innerText = upgradeConfig.label;
                if (loomUpgradeSubtext) loomUpgradeSubtext.innerText = upgradeConfig.subtext;

                if (gameState.resources.joules >= upgradeConfig.costJ && gameState.resources.wiring >= upgradeConfig.costW) {
                    if (btnUpgradeLoom) {
                        btnUpgradeLoom.style.opacity = "1.0";
                        btnUpgradeLoom.disabled = false;
                    }
                } else {
                    if (btnUpgradeLoom) {
                        btnUpgradeLoom.style.opacity = "0.35";
                        btnUpgradeLoom.disabled = true;
                    }
                }
            }
        }

        if (activeTension === "off") {
            elTensionDesc.innerText = "OFF — 0J/sec drain · Loom suspended";
        } else if (activeTension === "low") {
            elTensionDesc.innerText = "LOW — 2J/sec drain · 1 Wire every 10s · No snap risk";
        } else if (activeTension === "medium") {
            elTensionDesc.innerText = "MED — 5J/sec drain · 1 Wire every 5s · No snap risk";
        } else if (activeTension === "high") {
            elTensionDesc.innerText = "HIGH — 15J/sec drain · 1 Wire every 2s · 10% snap risk per increment";
        }
    }


    // Toggle Choice Encounter Overlay Panels reading from gameState.meta
    if (gameState.meta.morseDecoded && gameState.meta.stage0_ideologicalChoice === null) {
        panelMorseEncounter.classList.remove("hidden");
    } else {
        panelMorseEncounter.classList.add("hidden");
    }

    // Render Active Core Branch Tech Upgrades Buttons reading from gameState.meta.stage0_ideologicalChoice
    if (gameState.meta.stage0_ideologicalChoice === "A") {
        markerGridBranch.classList.remove("hidden");
        markerGridBranch.innerText = "✦ GRID SYSTEM: ALTERNATING CURRENT (AC)";
        markerGridBranch.className = "status-banner text-special";
        
        btnBuildAcGen.classList.remove("hidden");
        btnBuildFaraday.classList.remove("hidden");
    } else if (gameState.meta.stage0_ideologicalChoice === "B") {
        markerGridBranch.classList.remove("hidden");
        markerGridBranch.innerText = "⌗ GRID SYSTEM: DIRECT CURRENT (DC)";
        markerGridBranch.className = "status-banner";

        btnBuildTurbine.classList.remove("hidden");
        btnBuildLeyden.classList.remove("hidden");
        btnBuildJunction.classList.remove("hidden");
    }

    // Handle Victory Banner triggers reading from gameState.meta
    if (gameState.meta.victoryAchieved) {
        markerVictory.classList.remove("hidden");
    }

    // Step 2 Expedition Transport Crate UI Renderer
    if (gameState.crate && gameState.crate.unlocked && panelTransportCrate) {
        panelTransportCrate.classList.remove("hidden");

        const isPathA = gameState.meta.stage0_ideologicalChoice === "A";
        const minWires = 40;
        const maxWires = 100;
        const minGens = isPathA ? 2 : 5;
        const maxGens = isPathA ? 6 : 12;
        const unitName = isPathA ? "AC GENERATOR" : "LEYDEN JAR";

        // Branch indicator text
        if (crateBranchLabel) {
            crateBranchLabel.innerText = isPathA ? "BRANCH: AC GRID" : "BRANCH: DC MICRO-GRID";
        }

        // Available items beyond operational baseline limits
        const baselineWires = isPathA ? 40 : 30;
        const baselineGens = isPathA ? 5 : 0; // AC Generators (Path A) / Leyden Jars (Path B)
        const currentGenCount = isPathA ? (gameState.structures.acGenerators || 0) : (gameState.structures.leydenJars || 0);

        const availableWireToPack = Math.max(0, gameState.resources.wiring - baselineWires);
        const availableGenToPack = Math.max(0, currentGenCount - baselineGens);

        // Update packed item counts
        if (crateWireStatus) {
            crateWireStatus.innerText = `PACKED WIRES: ${gameState.crate.wires} / ${minWires} (MIN) [MAX ${maxWires}] (RESERVE REQ: ${baselineWires})`;
        }
        if (crateGenStatus) {
            crateGenStatus.innerText = `PACKED ${unitName}S: ${gameState.crate.generators} / ${minGens} (MIN) [MAX ${maxGens}]`;
        }

        // Pack Wire Button state
        if (btnPackWire) {
            btnPackWire.innerText = `[ PACK WIRE (+1) ]`;
            if (availableWireToPack > 0 && gameState.crate.wires < maxWires) {
                btnPackWire.style.opacity = "1.0";
                btnPackWire.disabled = false;
            } else {
                btnPackWire.style.opacity = "0.35";
                btnPackWire.disabled = true;
            }
        }

        // Pack Generator/Jar Button state
        if (btnPackGen) {
            btnPackGen.innerText = `[ PACK ${unitName} (+1) ]`;
            if (availableGenToPack > 0 && gameState.crate.generators < maxGens) {
                btnPackGen.style.opacity = "1.0";
                btnPackGen.disabled = false;
            } else {
                btnPackGen.style.opacity = "0.35";
                btnPackGen.disabled = true;
            }
        }

        // Launch Button readiness state
        if (btnLaunchExpedition) {
            const hasMinWires = gameState.crate.wires >= minWires;
            const hasMinGens = gameState.crate.generators >= minGens;

            if (hasMinWires && hasMinGens) {
                btnLaunchExpedition.style.opacity = "1.0";
                btnLaunchExpedition.disabled = false;
                if (launchSubtext) launchSubtext.innerText = "ALL MINIMUMS MET — READY FOR LAUNCH";
            } else {
                btnLaunchExpedition.style.opacity = "0.35";
                btnLaunchExpedition.disabled = true;
                if (launchSubtext) launchSubtext.innerText = `REQUIRES: ${minWires} Wires & ${minGens} ${unitName}s`;
            }
        }
    } else if (panelTransportCrate) {
        panelTransportCrate.classList.add("hidden");
    }

    // Handle Top Sticky Alert Bar flashing states using gameState.combat & uiState
    if (gameState.combat.underAttack) {
        elAlertBanner.classList.remove("hidden");
        elAlertBanner.style.backgroundColor = "var(--ember-red)";
        elAlertText.innerText = `\u26A0 SECURITY ALERT \u2014 EDISON SABOTAGE ACTIVE (${gameState.combat.attackCountdown || 10}s) \u26A0`;
    } else if (gameState.meta.departureMorseTriggered && !gameState.meta.departureMorseDecoded) {
        const displaySeconds = (typeof gameState.meta.morseCountdown === "number" && !isNaN(gameState.meta.morseCountdown)) 
            ? gameState.meta.morseCountdown 
            : 30;

        elAlertBanner.classList.remove("hidden");
        elAlertBanner.classList.remove("scroll-alert");
        elAlertBanner.style.backgroundColor = "var(--electric-cyan)";
        elAlertText.innerText = `\u25B6 DECODING DEPARTURE SIGNAL FROM POUGHKEEPSIE (${displaySeconds}s) \u25C0`;
    } else if (gameState.meta.morseTriggered && !gameState.meta.morseDecoded) {
        // Fallback guard to ensure countdown is a valid number
        const displaySeconds = (typeof gameState.meta.morseCountdown === "number" && !isNaN(gameState.meta.morseCountdown)) 
            ? gameState.meta.morseCountdown 
            : 30;

        elAlertBanner.classList.remove("hidden");
        elAlertBanner.classList.remove("scroll-alert");
        elAlertBanner.style.backgroundColor = "var(--electric-cyan)";
        elAlertText.innerText = `\u25B6 DECODING SIGNAL FROM POUGHKEEPSIE STATION (${displaySeconds}s) \u25C0`;
    } else if (gameState.uiState.terminalScrolledOut) {
        elAlertBanner.classList.remove("hidden");
        elAlertBanner.classList.add("scroll-alert");
        elAlertBanner.style.backgroundColor = "";
        elAlertText.innerText = "\u25B6 NEW LOG ENTRY AVAILABLE \u2014 CLICK TO VIEW TERMINAL \u25C0";
    } else {
        elAlertBanner.classList.add("hidden");
        elAlertBanner.classList.remove("scroll-alert");
    }

    // Manage Grid Connection Visual Status Indicators
    if (gameState.meta.victoryAchieved) {
        elGridStatus.innerText = "SECURED / STABLE";
        elGridStatus.className = "status-online";
    } else if (gameState.combat.underAttack) {
        elGridStatus.innerText = "SABOTAGED LOCKOUT";
        elGridStatus.className = "status-offline";
    } else if (gameState.meta.stage0_ideologicalChoice !== null) {
        elGridStatus.innerText = "OPERATIONAL POWERED";
        elGridStatus.className = "status-online";
    } else {
        elGridStatus.innerText = "OFFLINE";
        elGridStatus.className = "status-offline";
    }

    // Dynamic Button Dimming reading costs from gameState
    if (gameState.resources.joules < 10) { btnForge.style.opacity = "0.35"; } else { btnForge.style.opacity = "1.0"; }
    if (gameState.resources.wiring < 10) { btnBuildTurbine.style.opacity = "0.35"; } else { btnBuildTurbine.style.opacity = "1.0"; }
    if (gameState.resources.joules < 50) { btnBuildLoom.style.opacity = "0.35"; } else { btnBuildLoom.style.opacity = "1.0"; }
    if (gameState.resources.joules < 20 || gameState.resources.wiring < 5) { btnBuildAcGen.style.opacity = "0.35"; } else { btnBuildAcGen.style.opacity = "1.0"; }
    if (gameState.resources.wiring < 20) { btnBuildFaraday.style.opacity = "0.35"; } else { btnBuildFaraday.style.opacity = "1.0"; }
    if (gameState.resources.wiring < 5) { btnBuildLeyden.style.opacity = "0.35"; } else { btnBuildLeyden.style.opacity = "1.0"; }
    if (gameState.resources.joules < 200) { btnBuildJunction.style.opacity = "0.35"; } else { btnBuildJunction.style.opacity = "1.0"; }
    //if (btnExpandWarehouse) {
    //    if (gameState.resources.joules < 80 || gameState.resources.wiring < 10) {
    //        btnExpandWarehouse.style.opacity = "0.35";
    //    } else {
    //        btnExpandWarehouse.style.opacity = "1.0";
    //    }
    // }

    // Handle Status Footers & Rates Data Output Rows
    const acGens = gameState.structures.acGenerators || 0;
    const turbineCount = gameState.structures.turbines ? gameState.structures.turbines.count : 0;
    let passiveSum = (gameState.meta.stage0_ideologicalChoice === "A") ? (acGens * 5) : (turbineCount * 1);
    if (passiveSum > 0) {
        footGeneration.classList.remove("hidden");
        footGeneration.innerText = `+${passiveSum}J/s${gameState.combat.underAttack ? " [OFF]" : ""}`;
        footGeneration.className = gameState.combat.underAttack ? "text-danger" : "text-special";
    }

    if (gameState.structures.automatedLoom.built) {
        footLoom.classList.remove("hidden");
        const loomObj = gameState.structures.automatedLoom;
        footLoom.innerText = `LOOM:${loomObj.isBroken ? "HALT" : LOOM_CONFIGS[loomObj.tensionSetting].label}`;
        footLoom.className = loomObj.isBroken ? "text-danger" : "";
    }

    if (gameState.combat.trustActivated && !gameState.meta.victoryAchieved) {
        footThreat.classList.remove("hidden");
    } else {
        footThreat.classList.add("hidden");
    }

    const fCages = gameState.structures.faradayCages || 0;
    const jBoxes = gameState.structures.junctionBox.count || 0;
    let defSum = fCages + jBoxes;
    if (defSum > 0) {
        footDefenses.classList.remove("hidden");
        footDefenses.innerText = `DEF: ${fCages}FC / ${jBoxes}JB`;
    }
}