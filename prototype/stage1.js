// ==========================================
// STAGE 1: POUGHKEEPSIE TRANSITION & ARRIVAL
// ==========================================

// === EXPEDITION LAUNCH & STAGE 1 ARRIVAL ===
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

            // 1. Advance stage counter to Stage 1 (Poughkeepsie)
            gameState.meta.currentStage = 1;

            // 2. Hard-reset local resource balances back to baseline zero
            gameState.resources.joules = 0;
            gameState.resources.wiring = 0;

            // 3. Clear Stage 0 structures so the game loop stops passive generation (+0 J/s)
            if (gameState.structures) {
                if (gameState.structures.turbines) gameState.structures.turbines.count = 0;
                gameState.structures.acGenerators = 0;
                gameState.structures.leydenJars = 0;
                if (gameState.structures.automatedLoom) {
                    gameState.structures.automatedLoom.built = false;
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
                // Convert to full brass terminal button formatting if needed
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

// === EXPEDITION CRATE UNPACKING AT POUGHKEEPSIE ===
const btnUnpackCrateStage1 = document.getElementById("btn-unpack-crate");
if (btnUnpackCrateStage1) {
    btnUnpackCrateStage1.addEventListener("click", () => {
        if (!gameState.crate) return;

        const unpackedWires = gameState.crate.wires || 0;
        const unpackedGens = gameState.crate.generators || 0;
        const isPathA = gameState.meta.stage0_ideologicalChoice === "A";

        if (unpackedWires > 0) {
            gameState.resources.wiring = (gameState.resources.wiring || 0) + unpackedWires;
            gameState.crate.wires = 0;
        }

        if (unpackedGens > 0) {
            if (isPathA) {
                gameState.structures.acGenerators = (gameState.structures.acGenerators || 0) + unpackedGens;
            } else {
                gameState.structures.leydenJars = (gameState.structures.leydenJars || 0) + unpackedGens;
                gameState.caps.joulesMax = 100 + (gameState.structures.leydenJars * 100);
            }
            gameState.crate.generators = 0;
        }

        btnUnpackCrateStage1.classList.add("hidden");
        writeLog(`Unpacked ${unpackedWires} Wiring and ${unpackedGens} stowed unit(s) at Poughkeepsie Field Office.`, "unlock");
        renderUI();
    });
}

// === STAGE 1: POUGHKEEPSIE GAMEPLAY (FUTURE EXPANSION) ===
// Add Poughkeepsie Station mechanics, mills, relays, and Stage 1 event handlers here.
