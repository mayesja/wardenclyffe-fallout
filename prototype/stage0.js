// ==========================================
// STAGE 0: WARDENCLYFFE GAMEPLAY & CONTROLS
// ==========================================

// === MANUAL CRANK & FORGE CONTROLS ===
// === STAGE 0 MORSE INTERCEPT TRIGGER CHECK ===
function checkStage0MorseTrigger() {
    if (!gameState || !gameState.meta || gameState.meta.currentStage !== 0) return;
    if (gameState.meta.morseTriggered) return;

    const currentJoules = (gameState.resources && typeof gameState.resources.joules === "number")
        ? gameState.resources.joules
        : 0;

    if (currentJoules >= 50) {
        gameState.meta.morseTriggered = true;
        gameState.meta.morseCountdown = 30; // Initialize 30-second countdown integer
        if (!gameState.structures.morseReceiver) {
            gameState.structures.morseReceiver = { built: true, activeDecoding: true };
        } else {
            gameState.structures.morseReceiver.built = true;
            gameState.structures.morseReceiver.activeDecoding = true;
        }

        writeStoryLog("The spark-gap Morse receiver springs to life! It is automatically recording an incoming long-distance frequencies pattern...", "unlock");
        if (markerMorseDecoding) markerMorseDecoding.classList.remove("hidden");
    }
}

// Manual Kinetic Dynamo Crank Handler
btnCrank.addEventListener("click", () => {
    if (!gameState.caps) gameState.caps = { joulesMax: 100, wireStorageCap: 10 };

    if (gameState.meta.currentStage === 0) {
        let maxJouleCap = 100;

        if (gameState.meta.stage0_ideologicalChoice === "A") {
            maxJouleCap = 150;
        } else if (gameState.meta.stage0_ideologicalChoice === "B" && gameState.structures.leydenJars > 0) {
            maxJouleCap = 100 + (gameState.structures.leydenJars * 100);
        }

        gameState.caps.joulesMax = maxJouleCap;
    }

    const activeMaxCap = (gameState.meta.currentStage === 1 && typeof getStage1EffectiveJoulesMax === "function")
        ? getStage1EffectiveJoulesMax()
        : gameState.caps.joulesMax;

    if (gameState.resources.joules < activeMaxCap) {
        gameState.resources.joules += 1;
        writeFlavorLog("crank", "action");
        checkStage0MorseTrigger();
    } else {
        writeStoryLog("\u26A0\uFE0F Joule containment ceiling reached. Excess energy dispersed.", "warning");
    }

    renderUI();
});

// Manual Wiring Wire Forge Button
btnForge.addEventListener("click", () => {
    if (gameState.resources.joules >= 10) {
        if (gameState.resources.wiring >= gameState.caps.wireStorageCap) {
            writeStoryLog("Logistics error: Stored spool rack capacity overflow limits hit. Upgrade warehouse storage capacity to forge more.", "warning");
            return;
        }
        gameState.resources.joules -= 10;
        gameState.resources.wiring += 1;
        writeFlavorLog("forgeWire", "action");
    }
    renderUI();
});

// Emergency Capacitor Dump Button
btnOvercharge.addEventListener("click", () => {
    if (gameState.resources.wiring >= 5 && !gameState.meta.capacitorOvercharged) {
        gameState.meta.capacitorOvercharged = true;
        
        let generatedYield = Math.floor(gameState.resources.joules / 10) * 2;
        gameState.caps.wireStorageCap += generatedYield;
        gameState.resources.wiring += generatedYield;
        gameState.resources.joules = 0;

        btnOvercharge.classList.add("hidden");
        panelOverchargeDepleted.classList.remove("hidden");

        writeLog(`\u26A0\uFE0F CRITICAL DIRECT OVERCHARGE SPENT! Dissipated entire storage core to weld out +${generatedYield} Wiring instantly.`, "warning");
    }
    renderUI();
});

// === PNEUMATIC LOOM CONTROLS & UPGRADES ===

// Build Automated Loom Infrastructure
btnBuildLoom.addEventListener("click", () => {
    if (gameState.resources.joules >= 50) {
        gameState.resources.joules -= 50;
        
        // Update structural state in gameState (explicitly defaulting to OFF)
        gameState.structures.automatedLoom.built = true;
        gameState.structures.automatedLoom.count = 1;
        gameState.structures.automatedLoom.tensionSetting = "off";
        
        writeLog("Constructed automated mechanical Pneumatic Loom system. System in STANDBY (OFF).", "unlock");
    }
    renderUI();
});

// Repair Snap Event
btnRepairLoom.addEventListener("click", () => {
    if (gameState.resources.joules >= 10) {
        gameState.resources.joules -= 10;
        
        // Reset loom broken state in gameState
        gameState.structures.automatedLoom.isBroken = false;
        loomProgressMs = 0; // Reset progress tracking counter
        
        writeLog("Re-threaded snapped shuttle lines and centered guides. Loom mechanical reliability restored.", "action");
    }
    renderUI();
});

// Loom Speed Tuning Selectors
function setLoomTension(mode) {
    if (gameState.structures.automatedLoom.isBroken) return;

    const currentLoomTier = gameState.upgrades ? gameState.upgrades.loomSpeedTier : 1;
    if (mode === "medium" && currentLoomTier < 2) {
        writeLog("\u26A0\uFE0F MED tension locked. Requires Loom Speed Upgrade Tier 2.", "warning");
        return;
    }
    if (mode === "high" && currentLoomTier < 3) {
        writeLog("\u26A0\uFE0F HIGH tension locked. Requires Loom Speed Upgrade Tier 3.", "warning");
        return;
    }
    
    // Timer Reset Rule: Reset progress on any state switch
    if (gameState.structures.automatedLoom.tensionSetting !== mode) {
        loomProgressMs = 0;
    }

    // Save tension setting into gameState tree
    gameState.structures.automatedLoom.tensionSetting = mode;
    
    writeLog(`Pneumatic loom cycle frequency regulator adjusted to [${mode.toUpperCase()} TENSION].`, "action");
    
    // Refresh UI to update active button styles and descriptions
    renderUI();
}

if (btnTensionOff) btnTensionOff.addEventListener("click", () => setLoomTension("off"));
btnTensionLow.addEventListener("click", () => setLoomTension("low"));
btnTensionMed.addEventListener("click", () => setLoomTension("medium"));
btnTensionHigh.addEventListener("click", () => setLoomTension("high"));

// Vertical Pneumatic Loom Speed Tier Upgrade Handler
if (btnUpgradeLoom) {
    btnUpgradeLoom.addEventListener("click", () => {
        if (!gameState.upgrades) gameState.upgrades = { rackTier: 0, loomSpeedTier: 1 };
        const loomTier = gameState.upgrades.loomSpeedTier;

        if (loomTier >= 3) return;

        const config = LOOM_UPGRADE_CONFIG[loomTier - 1];
        if (gameState.resources.joules >= config.costJ && gameState.resources.wiring >= config.costW) {
            gameState.resources.joules -= config.costJ;
            gameState.resources.wiring -= config.costW;
            gameState.upgrades.loomSpeedTier++;

            const unlockedMode = gameState.upgrades.loomSpeedTier === 2 ? "MED" : "HIGH";
            writeLog(`\u26A1 Pneumatic Loom drive mechanisms upgraded! Unlocked [${unlockedMode}] speed setting.`, "unlock");
        } else {
            writeLog(`Insufficient resources. Requires ${config.costJ} Joules and ${config.costW} Wires.`, "warning");
        }
        renderUI();
    });
}

// === WIRE SPOOL RACK EXPANSIONS ===

// Wire Spool Rack Expansion Handler (5-second Timer & Tier Costs)
if (btnExpandWarehouse) {
    btnExpandWarehouse.addEventListener("click", () => {
        if (buildCooldownRemaining > 0) {
            writeLog("\u26A0\uFE0F Floor construction lines busy. Awaiting structural frame assembly.", "warning");
            return;
        }

        if (!gameState.upgrades) gameState.upgrades = { rackTier: 0, loomSpeedTier: 1 };
        const currentTier = gameState.upgrades.rackTier;

        if (currentTier >= 5 || gameState.caps.wireStorageCap >= 100) {
            writeLog("Maximum Wire Rack capacity (100) already reached.", "warning");
            return;
        }

        const config = RACK_TIER_CONFIG[currentTier];
        if (gameState.resources.joules >= config.costJ) {
            gameState.resources.joules -= config.costJ;
            buildCooldownRemaining = 5; // 5-second build timer

            gameState.queues.constructionJobs.push({
                id: `RACK_TIER_${currentTier + 1}`,
                onComplete: () => {
                    gameState.upgrades.rackTier++;
                    gameState.caps.wireStorageCap = config.cap;
                    writeLog(`\uD83D\uDD27 Wire Spool Rack expansion complete! Capacity increased to ${config.cap} Wires.`, "unlock");
                    renderUI();
                }
            });

            writeLog(`Initiating Wire Spool Rack construction tier (5s build time)...`, "action");
        } else {
            writeLog(`Insufficient Joules. Requires ${config.costJ} Joules for this rack expansion tier.`, "warning");
        }
        renderUI();
    });
}

// === BLUFF-SIDE TURBINE & MORSE INTERCEPT (AC VS. DC) ===

// Recover Bluff-Side Turbine Stack
btnBuildTurbine.addEventListener("click", () => {
    if (gameState.resources.wiring >= 10) {
        gameState.resources.wiring -= 10;
        
        // Increment handCrank / coil count in gameState structures
        // Increment Bluff-Side Turbines count in gameState structures
        gameState.structures.turbines.count++;
        const turbineTotal = gameState.structures.turbines.count;
        
        writeFlavorLog("turbine", "unlock");
        writeStoryLog(`Turbine assembly #${turbineTotal} recovered along coastal cliff (+1J/s).`, "unlock");
    }
    renderUI();
});

// Branch Encounter Choice A (AC Path)
btnChoiceAC.addEventListener("click", () => {
    if (gameState.resources.wiring >= 15) {
        gameState.resources.wiring -= 15;
        gameState.meta.stage0_ideologicalChoice = "A";
        gameState.combat.trustActivated = true; // Edison trust begins tracking
        gameState.combat.nextAttackTime = 30;   // Arm first sabotage window
        panelMorseEncounter.classList.add("hidden");
        markerMorseDecoding.classList.add("hidden");
        
        gameState.caps.joulesMax = 150;

        const warehouseBtn = document.getElementById("btn-expand-warehouse");
        const warehouseSubtext = warehouseBtn ? warehouseBtn.querySelector(".btn-subtext") : null;
        if (warehouseSubtext) {
            warehouseSubtext.innerText = "Cost: 80J, 10 Wiring — Expands max wire storage cap by +20";
        }

        writeStoryLog("Agreement Signed. Poughkeepsie Station shares Alternating Current blueprints. \u26A0\uFE0F Warning: The Edison Trust has declared our project an illegal patent infringement!", "warning");
    }
    renderUI();
});

// Branch Encounter Choice B (DC Path)
btnChoiceDC.addEventListener("click", () => {
    if (gameState.resources.wiring >= 10) {
        gameState.resources.wiring -= 10;
        gameState.meta.stage0_ideologicalChoice = "B";
        
        // Path B starts with 0 Leyden Jars (Max = 100J until first Jar built)
        gameState.structures.leydenJars = 0;
        
        gameState.combat.trustActivated = true;
        gameState.combat.nextAttackTime = 45;
        panelMorseEncounter.classList.add("hidden");
        markerMorseDecoding.classList.add("hidden");
        writeStoryLog("Transmission Denied. Locked keys down. We will shelter behind local isolation fields and store power natively inside Leyden arrays.", "unlock");
    }
    renderUI();
});

// === EDISON TRUST DEFENSE & BRANCH STRUCTURES ===

// Build AC Generator Upgrade
btnBuildAcGen.addEventListener("click", () => {
    if (buildCooldownRemaining > 0) {
        writeLog("Construction lines busy. Awaiting core configuration assembly stabilization.", "warning");
        return;
    }

    if (gameState.resources.joules >= 20 && gameState.resources.wiring >= 5) {
        buildCooldownRemaining = 5; // Start 5s queue countdown
        gameState.resources.joules -= 20;
        gameState.resources.wiring -= 5;

        // Push structural construction job into the gameState queue
        gameState.queues.constructionJobs.push({
            id: "AC_GEN",
            onComplete: () => {
                // Ensure acGenerators property exists and increment it directly
                gameState.structures.acGenerators = (gameState.structures.acGenerators || 0) + 1;
                writeLog(`Heavy rotation turbine configured. AC Generator system #${gameState.structures.acGenerators} integrated. (+5J/s)`, "unlock");
                renderUI(); // Refresh UI immediately on build completion
            }
        });

        writeLog("Initiating assembly sequence for Heavy AC Generator core...", "action");
    } else {
        writeLog("Incomplete sub-components inventory. Cannot construct AC generation configuration matrix.", "warning");
    }
    renderUI();
});

// Build Leyden Jar Assembly (Path B Exclusive)
btnBuildLeyden.addEventListener("click", () => {
    if (buildCooldownRemaining > 0) {
        writeLog("Assembly lines occupied. Awaiting capacitive stabilization.", "warning");
        return;
    }

    if (gameState.resources.wiring >= 5) {
        buildCooldownRemaining = 5; // Start 5s queue countdown
        gameState.resources.wiring -= 5;

        // Push Leyden Jar construction job into queue
        gameState.queues.constructionJobs.push({
            id: "LEYDEN_JAR",
            onComplete: () => {
                gameState.structures.leydenJars = (gameState.structures.leydenJars || 0) + 1;
                
                // Base capacity is 100J. Each Leyden Jar adds +100J storage capacity.
                // 1 Jar = 200J, 2 Jars = 300J, 3 Jars = 400J
                const newMax = 100 + (gameState.structures.leydenJars * 100);
                gameState.caps.joulesMax = newMax;

                writeLog(`Capacitive array sealed. Leyden Jar #${gameState.structures.leydenJars} connected! Storage ceiling expanded to ${newMax}J.`, "unlock");
                renderUI();
            }
        });

        writeLog("Initiating glass-and-foil foil layering sequence for Leyden Jar...", "action");
    } else {
        writeLog("Insufficient Wiring. 5 Wiring required to fashion capacitive plates.", "warning");
    }
    renderUI();
});

// Faraday Cage Shield Builder (Path A Exclusive)
btnBuildFaraday.addEventListener("click", () => {
    if (gameState.resources.wiring >= 20) {
        gameState.resources.wiring -= 20;
        gameState.structures.faradayCages = (gameState.structures.faradayCages || 0) + 1;
        writeLog(`Copper mesh framework anchored. Faraday Cage shields #${gameState.structures.faradayCages} established. Threat approach windows extended.`, "unlock");
    }
    renderUI();
});

// Build Junction Box Shield Builder (Path B Exclusive)
btnBuildJunction.addEventListener("click", () => {
    if (gameState.resources.joules >= 200) {
        gameState.resources.joules -= 200;
        
        if (!gameState.structures.junctionBox) {
            gameState.structures.junctionBox = { built: true, count: 0 };
        }
        gameState.structures.junctionBox.built = true;
        gameState.structures.junctionBox.count = (gameState.structures.junctionBox.count || 0) + 1;

        writeLog(`Isolated relay point wired. Junction Box #${gameState.structures.junctionBox.count} installed. Incoming sabotage damage blunted.`, "unlock");
    } else {
        writeLog("Insufficient Joules. Requires 200J to energize localized isolation breaker.", "warning");
    }
    renderUI();
});

// === EXPEDITION TRANSPORT CRATE CONTROLS ===

/* --- STAGE 0 DEPARTURE MORSE INTERCEPT TRIGGER CHECK --- */
function checkDepartureMorseTrigger() {
    // Guard: Ensure trigger executes ONCE per playthrough
    if (gameState.meta.departureMorseTriggered) return;

    // Stage 0 defense/stabilization requirement check (victory condition achieved)
    if (gameState.meta.victoryAchieved) {
        gameState.meta.departureMorseTriggered = true;
        gameState.meta.morseCountdown = 30; // Initialize 30-second decode countdown
        gameState.structures.morseReceiver.activeDecoding = true;

        writeStoryLog("The spark-gap Morse receiver energizes! Intercepting high-frequency transmission from Poughkeepsie Relay...", "unlock");

        if (markerDepartureMorseDecoding) {
            markerDepartureMorseDecoding.classList.remove("hidden");
        }
    }
}

if (btnPackWire) {
    btnPackWire.addEventListener("click", () => {
        const isPathA = gameState.meta.stage0_ideologicalChoice === "A";
        const baselineWires = isPathA ? 40 : 30;
        const maxWires = 100;

        if (gameState.resources.wiring > baselineWires && gameState.crate.wires < maxWires) {
            gameState.resources.wiring -= 1;
            gameState.crate.wires += 1;
            writeLog(`Packed +1 Copper Wiring into Transport Crate. (Crate Wires: ${gameState.crate.wires})`, "action");
        } else {
            writeLog("Cannot pack wire: Operational baseline reached or Crate wire capacity full.", "warning");
        }
        renderUI();
    });
}

if (btnPackGen) {
    btnPackGen.addEventListener("click", () => {
        const isPathA = gameState.meta.stage0_ideologicalChoice === "A";
        const maxGens = isPathA ? 6 : 12;
        const unitName = isPathA ? "AC Generator" : "Leyden Jar";

        if (isPathA) {
            const baselineGens = 5; // Operational baseline for AC path
            if ((gameState.structures.acGenerators || 0) > baselineGens && gameState.crate.generators < maxGens) {
                gameState.structures.acGenerators -= 1;
                gameState.crate.generators += 1;
                writeLog(`Packed +1 ${unitName} into Transport Crate. Active generation adjusted. (Crate Units: ${gameState.crate.generators})`, "action");
            } else {
                writeLog(`Cannot pack ${unitName}: Baseline capacity locked or Crate ceiling met.`, "warning");
            }
        } else {
            const baselineJars = 0; // Baseline for Leyden Jars
            if ((gameState.structures.leydenJars || 0) > baselineJars && gameState.crate.generators < maxGens) {
                gameState.structures.leydenJars -= 1;
                gameState.crate.generators += 1;
                
                // Recalculate max Joule capacity on packing a Jar
                const newMax = 100 + (gameState.structures.leydenJars * 100);
                gameState.caps.joulesMax = newMax;

                writeLog(`Packed +1 ${unitName} into Transport Crate. Storage capacity re-indexed to ${newMax}J. (Crate Units: ${gameState.crate.generators})`, "action");
            } else {
                writeLog(`Cannot pack ${unitName}: Crate ceiling met or no extra jars available.`, "warning");
            }
        }
        renderUI();
    });
}