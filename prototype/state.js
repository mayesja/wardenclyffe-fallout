// ==========================================
// === SECTION 1: STATIC CONFIGURATION CONSTANTS ===
// ==========================================
// These values never change while the game is running. They are our balance blueprint.

const INITIAL_WIRE_STORAGE_CAP = 20; // Default max limit for carrying copper wiring
const SYSTEM_TICK_RATE_MS = 1000;    // The global heartbeat timer runs every 1000ms (1 second)

// This dictionary holds the precise tuning metrics for our automated loom machinery
const LOOM_CONFIGS = {
    off:    { jouleDrain: 0,  wireIntervalMs: 0,     label: "OFF " },
    low:    { jouleDrain: 2,  wireIntervalMs: 10000, label: "LOW " },
    medium: { jouleDrain: 5,  wireIntervalMs: 5000,  label: "MED " },
    high:   { jouleDrain: 15, wireIntervalMs: 2000,  label: "HIGH " }
};

// Centralized atmospheric Tesla-punk flavor pools for kinetic player actions
const FLAVOR_POOLS = {
    crank: [
        "Dynamo armature manually cranked. Produced 1 Joule.",
        "Brass crank turned. Blue sparks shower from the commutator.",
        "Flywheel spun to speed. Kinetic torque converted to raw Joules.",
        "Heavy armature rotated against magnetic field resistance."
    ],
    forgeWire: [
        "Drew hot raw copper through processing dies. Created +1 Wiring units.",
        "Red-hot copper rod extruded into fine conductive filament.",
        "Tension calibrated on wire drawer. +1 Wire spooled.",
        "Ductile copper forced through diamond dies into precision wire."
    ],
    turbine: [
        "Coastal cliff wind engaged. Bluff-Side Turbine online.",
        "Bluff winds catch turbine blades. Kinetic drive engaged.",
        "Gearing locked into main bus line. Wind turbine spinning."
    ],
    loomSnap: [
        "\uD83D\uDCA5 SYSTEM CRASH: Dynamic shuttle lines snapped under High Tension load! Loom halted.",
        "\uD83D\uDCA5 MECHANISM JAM: Tension load sheared shuttle guide pins! Loom offline.",
        "\uD83D\uDCA5 CABLE FAILURE: Overspeed stress snapped primary weave wire! Loom halted."
    ],
    clearGrates: [
        "\u26A1 Driftwood cleared from flume gate. Shaft RPM climbing.",
        "\u26A1 River silt flushed from intake vanes. Water pressure rising.",
        "\u26A1 Iron drive shaft humming smoother. Kinetic Momentum up."
    ]
};

// Selection of warnings triggered when an Edison saboteur strikes the station
const ATTACK_MESSAGES = [
    "An agent cut the transmission lines!",
    "Saboteur spotted in the relay room. Emergency shutdown initiated.",
    "Wire stripper located in sector 3. Generation disrupted.",
    "Agent interference — capacitor array shorted out.",
    "Edison operative breached the dynamo room."
];

// Wire Rack Cost & Capacity Table (Strictly under 150J cap)
const RACK_TIER_CONFIG = [
    { tier: 0, costJ: 15,  cap: 20,  label: "BUILD INITIAL RACK (+20 CAP)", subtext: "Cost: 15 Joules" },
    { tier: 1, costJ: 30,  cap: 40,  label: "EXPAND RACK (+20 / 40 CAP)",   subtext: "Cost: 30 Joules" },
    { tier: 2, costJ: 50,  cap: 60,  label: "EXPAND RACK (+20 / 60 CAP)",   subtext: "Cost: 50 Joules" },
    { tier: 3, costJ: 75,  cap: 80,  label: "EXPAND RACK (+20 / 80 CAP)",   subtext: "Cost: 75 Joules" },
    { tier: 4, costJ: 110, cap: 100, label: "EXPAND RACK (+20 / 100 CAP)",  subtext: "Cost: 110 Joules" }
];

// Loom Tier Upgrade Requirements
const LOOM_UPGRADE_CONFIG = [
    { targetTier: 2, costJ: 50,  costW: 30, label: "[ UPGRADE LOOM: MED ]",  subtext: "Requires 50 Joules & 30 Wires" },
    { targetTier: 3, costJ: 100, costW: 50, label: "[ UPGRADE LOOM: HIGH ]", subtext: "Requires 100 Joules & 50 Wires" }
];

// ==========================================
// === SECTION 2: GLOBAL GAME STATE TREE ===
// ==========================================
// Single source of truth holding all player resources, buildings, flags, and UI state.

const gameState = {
    // Narrative, progression, & system metadata
    // Narrative, progression, & system metadata
    meta: {
        currentStage: 0,                           // Tracks current story/engine stage
        saveVersion: "1.0.0",                      // Schema version for future save systems
        lastTimestamp: Date.now(),                 // Timestamp of last loop tick
        victoryAchieved: false,                    // Master game victory flag
        morseTriggered: false,                     // Signal intercept activated at 50J
        morseDecoded: false,                       // Decoding countdown finished flag
        morseCountdown: 30,                        // Active countdown timer integer
        departureMorseTriggered: false,            // Stage 0 departure Morse signal triggered flag
        departureMorseDecoded: false,              // Stage 0 departure Morse signal decoded flag
        stage0_ideologicalChoice: null,            // Permanent path choice: "A" (AC) or "B" (DC)
        capacitorOvercharged: false,               // One-time emergency dump flag
        // === STAGE 1 FLUME RETROFIT STATE FLAGS ===
        stage1CrateUnpacked: false,                // Tracks whether Poughkeepsie crate has been unpacked
        stage1CrisisTriggered: false,              // Tracks whether Stage 1 100-wire alert has fired
        stage1FlumeWheelUnlocked: false,           // Tracks whether [ RETROFIT FLUME WHEEL ] is unlocked
        flumeRetrofitActive: false,                // Tracks whether the 30s flume retrofit timer is running
        flumeRetrofitRemaining: 0,               // Seconds remaining in the 30s flume retrofit countdown
        flumeRetrofitCompleted: false,             // Tracks whether the 30s flume retrofit has finished
        // === STAGE 1 HYDRO-DRIVE STATE IN META ===
        flumeWheelActive: false,                   // Tracks whether the hydro flume wheel is online
        hydroOnline: false,                        // True once 30s flume retrofit finishes in Stage 1
        shaftRpm: 0,                               // Live hydro shaft speed (0 to 120 RPM)
        siltDecayAccumulator: 0,                   // 1Hz tick counter for silt drag decay
        siltDragAccumulator: 0,                    // 1Hz tick counter for gate silt drag
        clearGratesCooldown: 0,                    // Remaining seconds on [ CLEAR INTAKE GRATES ] cooldown
        // === STAGE 1 FLUME GATE & ESCALATION STATE ===
        flumeGateUnlocked: false,                  // Unlocks flume gate controls once shaftRpm >= 60
        flumeGateMode: "NOMINAL",                  // Active gate mode: "RESTRICTED", "NOMINAL", or "WIDE_OPEN"
        siltChoked: false,                         // True when WIDE_OPEN suffers a silt choke
        escalation100AlertFired: false,            // Ensures 100+ RPM AC/DC alert fires only once
        // === STAGE 1 HEAVY WIRE LOOM STATE ===
        heavyLoomUnlocked: false,                  // Unlocks at 1,000J once hydroOnline is true in Stage 1
        heavyLoomBuilding: false,                  // True while 5-second Heavy Wire Loom build timer runs
        heavyLoomBuildRemaining: 0,                // Seconds remaining in Heavy Wire Loom construction
        heavyLoomBuilt: false,                     // True once Heavy Wire Loom construction completes
        heavyLoomActive: false,                    // True when switched ON, false when switched OFF
        heavyLoomProgress: 0,                      // Accumulates 0 to 2.0 seconds of RPM-scaled progress
        // === STAGE 1 FORK 2 TRANSMISSION STATE ===
        stage1ForkTriggered: false,                // True once Fork 2 30s decode has triggered in Stage 1
        stage1ForkDecoding: false,                 // True while 30s Fork 2 decoding countdown is active
        stage1ForkDecodeTimer: 0,                  // Seconds remaining in Fork 2 30s decode countdown
        stage1ForkChoiceReady: false,              // True once 30s Fork 2 decode finishes and choice card is ready
        stage1_forkChoice: null,                   // Locked Fork 2 choice: "AC_1", "AC_2", "DC_1", "DC_2", or null
        // === STAGE 1 FORK 2 BRANCH TECH STATE ===
        inductionCoilCount: 0,                     // Completed AC_1 Induction Coil Arrays
        submergedBuoyCount: 0,                     // Completed AC_2 Submerged Buoy Nodes
        accumulatorCellCount: 0,                   // Completed DC_1 Accumulator Cells
        municipalTapCount: 0,                      // Completed DC_2 Municipal Feeder Taps
        branchBuildActive: false,                  // True while a Fork 2 branch structure is building
        branchBuildRemaining: 0,                   // Seconds remaining on active branch build
        branchBuildTotal: 0,                       // Total seconds for active branch build (8 or 10)
        branchBuildKey: null,                      // Active building branch key ("AC_1", "AC_2", "DC_1", "DC_2", or null)
        // === STAGE 1 TRUST ATTACKS & DEBUFFS STATE ===
        stage1_attackTimer: 90,                    // Seconds until next Stage 1 Trust attack once Fork 2 is chosen
        stage1_genPauseTimer: 0,                   // Remaining seconds (0-10) of passive Joule generation pause
        stage1_jpsDebuffTimer: 0,                  // Remaining seconds of passive J/sec debuff
        stage1_jpsDebuffPct: 0,                    // Fractional passive J/sec reduction (e.g., 0.50 = -50%)
        stage1_wpsDebuffTimer: 0,                  // Remaining seconds of Heavy Wire Loom progress rate debuff
        stage1_wpsDebuffPct: 0,                    // Fractional loom progress rate reduction (e.g., 0.25 = -25%)
        stage1_capDebuffTimer: 0,                  // Remaining seconds of effective Joule cap debuff
        stage1_capDebuffPct: 0,                    // Fractional effective joulesMax reduction (e.g., 0.50 = -50%)
        sparkGapGridCount: 0,                      // Completed AC_1 Spark-Gap Perimeter Grids
        acousticChokeCount: 0,                     // Completed AC_2 Acoustic Dampening Chokes
        bedrockShieldCount: 0,                     // Completed DC_1 Bedrock Ground Shields
        phaseShifterCount: 0,                      // Completed DC_2 Rotary Phase-Shifters
        defenseBuildActive: false,                 // True while a 5s Stage 1 countermeasure build is active
        defenseBuildRemaining: 0,                  // Seconds remaining on active countermeasure build
        defenseBuildTotal: 0,                      // Total build duration in seconds (5s)
        defenseBuildKey: null,                     // Active countermeasure key ("AC_1", "AC_2", "DC_1", "DC_2", or null)
        stage1_migrationPrepared: false,           // True once Stage 1 crate departure/migration is prepared
        stage1_ithacaDispatchTriggered: false,     // True once spoofed Ithaca dispatch has triggered in Stage 1
        stage1_ithacaDispatchActive: false,        // True while spoofed Ithaca dispatch card/signal banner is awaiting action
        crateWiring: 0,                            // Sealed wiring amount in Stage 1 light relocation crate
        crateSchematicsPacked: false,              // True when Stage 1 branch tech & defense schematics are packed north
        cratePortableDrive: null,                  // Portable drive packed in Stage 1 crate (e.g., "hand_crank_dynamo")
        stage1_poughkeepsieLeftUnprotected: false, // True when Poughkeepsie is left on skeleton automation
        // === STAGE 2 ITHACA GORGE & WIRELESS STATE ===
        stage2_crankedJoules: 0,                   // Total Joules cranked via Stage 2 hand-crank dynamo
        stage2_wirelessUnlocked: false,            // True once stage2_crankedJoules reaches wireless unlock threshold
        stage2_transceiverCrafted: false,          // True once [ CRAFT RADIOWAVE TRANSCEIVER ] is built
        logIncrementId: 0                          // Terminal log counter ID
    },

    // Core game resource balances
    resources: {
        joules: 0.0,                               // Raw electrical energy balance
        wiring: 0,                                 // Processed copper wiring items
        knowledgePoints: 0.0                       // Research currency for tech trees
    },
    // Maximum resource storage boundaries
    caps: {
        joulesMax: 100.0,                          // Maximum Joule capacity ceiling
        wireStorageCap: 20,                        // Maximum copper wire storage limit
        wiringMax: 20                              // Maximum wiring cap ceiling (raised to 200 on Heavy Wire Loom build)
    },
    // Upgrade Progression Tier Tracking
    upgrades: {
        rackTier: 0,                               // 0: Unbuilt, 1: Initial (20), 2: +20 (40), 3: +20 (60), 4: +20 (80), 5: +20 (100)
        loomSpeedTier: 1                           // 1: Base (OFF/LOW unlocked), 2: MED unlocked, 3: HIGH unlocked
    },
    // Machine and structural infrastructure tracking
    structures: {
        handCrank: { count: 1, baseYield: 1.0 },   // Starting manual dynamo structure
        turbines: { count: 0, baseYield: 1.0 },    // Stage 0 Bluff-Side Hydro/Wind Turbines
        automatedLoom: { 
            built: false,                          // Unlocked pneumatic loom state
            count: 0,                              // Total looms constructed
            tensionSetting: "off",                 // Active tension toggle ("off", "low", "medium", "high")
            isBroken: false                        // Broken/jammed flag for loom repair cycles
        },
        junctionBox: { built: false, count: 0 },   // Branch B defense mitigation structure
        morseReceiver: { built: false, activeDecoding: false }, // Morse communications module
        acGenerators: 0,                           // Path A high-yield generators
        faradayCages: 0,                           // Path A defense units
        leydenJars: 0                              // Path B defense/storage units
    },
    // Engine job execution queues
    queues: {
        activeExpeditions: [],                     // Active outbound scouting missions
        constructionJobs: [],                      // Structure creation pipelines
        combatCooldowns: []                        // Attack delay timers
    },
    // Step 2 Expedition Transport Crate Storage State
    crate: {
        wires: 0,
        generators: 0,                             // AC Generators (Path A) or Leyden Jars (Path B)
        unlocked: false
    },
    // Edison Trust conflict & threat state
    combat: {
        trustActivated: false,                     // Flag initiating saboteur attack loop
        underAttack: false,                        // Blackout lockout flag during raids
        attackCountdown: 10,                       // Blackout lockout duration remaining
        nextAttackTime: 0,                         // Timer to next raid
        threatLevel: 0.0,                          // Aggro meter scaling attack frequency
        defenseModifiers: {
            attackSlowingFactor: 1.0,              // Multiplier slowing down enemy strikes
            damageReductionFactor: 1.0             // Multiplier blunting incoming resource damage
        }
    },
    // Client view & interface state
    uiState: {
        activeTab: "station-floor",                // Currently targeted navigation tab
        terminalScrolledOut: false,                // Sticky banner scroll alert flag
        lastLogText: "",                           // Deduplication: raw text of last incoming log
        lastLogClass: "",                          // Deduplication: style class of last log
        lastLogCount: 1,                           // Deduplication: repeat count multiplier
        lastLogElement: null                       // Deduplication: reference to last log DOM element
    }
};

// Operational Runtime Internal Timers (Non-persisted loop sub-ticks)
let loomProgressMs = 0;          // Internal millisecond timer tracking active loom progress
let buildCooldownRemaining = 0; // Internal cooldown tracking seconds remaining on active construction

// ==========================================
// === SECTION 3: SHARED BOUNDARY & MATH HELPERS ===
// ==========================================

// Enforces capacity limits on resources using the unified gameState tree
function enforceBoundaries() {
    // Ensure nested objects exist in gameState
    if (!gameState.resources) gameState.resources = { joules: 0, wiring: 0 };
    if (!gameState.caps) gameState.caps = { joulesMax: 100, wireStorageCap: 10, wiringMax: 20 };

    // Clamp Joules between 0 and effective joulesMax (without overwriting gameState.caps.joulesMax)
    const effectiveJoulesMax = (typeof getStage1EffectiveJoulesMax === "function")
        ? getStage1EffectiveJoulesMax()
        : gameState.caps.joulesMax;
    if (gameState.resources.joules < 0) gameState.resources.joules = 0;
    if (gameState.resources.joules > effectiveJoulesMax) {
        gameState.resources.joules = effectiveJoulesMax;
    }

    // Clamp Wiring between 0 and the active wiring ceiling
    const effectiveWireCap = Math.max(
        gameState.caps.wireStorageCap || 0,
        gameState.caps.wiringMax || 0
    );
    if (gameState.resources.wiring < 0) gameState.resources.wiring = 0;
    if (effectiveWireCap > 0 && gameState.resources.wiring > effectiveWireCap) {
        gameState.resources.wiring = effectiveWireCap;
    }
}

// ==========================================
// === SECTION 4: MASTER 1Hz GAME CLOCK & STARTUP ===
// ==========================================

setInterval(() => {
    // --------------------------------------
    // Part A: Saboteur Ambush Event Systems Lockouts
    // --------------------------------------
    if (gameState.combat.underAttack) {
        gameState.combat.attackCountdown--;
        if (gameState.combat.attackCountdown <= 0) {
            gameState.combat.underAttack = false;
            writeLog("Relay lines reset. Local generator networks back online.", "system");
        }
        renderUI();
        return;
    }

    // === STAGE 1 HYDRO COOLDOWN, GATE DYNAMICS & ESCALATION CLOCK ===
    if (typeof gameState.meta.clearGratesCooldown === "number" && gameState.meta.clearGratesCooldown > 0) {
        gameState.meta.clearGratesCooldown = Math.max(0, gameState.meta.clearGratesCooldown - 1);
    }

    if (gameState.meta.currentStage === 1 && gameState.meta.hydroOnline) {
        const gateMode = gameState.meta.flumeGateMode || "NOMINAL";
        const isChoked = Boolean(gameState.meta.siltChoked);
        let rpm = typeof gameState.meta.shaftRpm === "number" ? gameState.meta.shaftRpm : 0;

        if (gateMode === "NOMINAL") {
            gameState.meta.siltDragAccumulator = (gameState.meta.siltDragAccumulator || 0) + 1;
            if (gameState.meta.siltDragAccumulator >= 2) {
                gameState.meta.siltDragAccumulator = 0;
                rpm -= 1;
            }
            if (!isChoked && rpm > 60) {
                rpm -= 1;
            }
            gameState.meta.siltDecayAccumulator = 0;
        } else if (gateMode === "RESTRICTED") {
            gameState.meta.siltDragAccumulator = (gameState.meta.siltDragAccumulator || 0) + 1;
            if (gameState.meta.siltDragAccumulator >= 4) {
                gameState.meta.siltDragAccumulator = 0;
                rpm -= 1;
            }
            if (!isChoked && rpm > 30) {
                rpm -= 1;
            }
            gameState.meta.siltDecayAccumulator = 0;
        } else if (gateMode === "WIDE_OPEN") {
            gameState.meta.siltDragAccumulator = 0;
            gameState.meta.siltDecayAccumulator = 0;

            if (!isChoked) {
                if (Math.random() < 0.10) {
                    gameState.meta.siltChoked = true;
                    writeLog("\u26A0\uFE0F [ALERT] Heavy river debris choking wide-open flume gate! RPM climb stalled\u2014clear intake grates to flush blockage.", "warning");
                } else {
                    rpm += 2;
                }
            } else {
                rpm -= 2;
            }
        }

        gameState.meta.shaftRpm = Math.max(0, Math.min(120, rpm));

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
    } else {
        gameState.meta.siltDecayAccumulator = 0;
        gameState.meta.siltDragAccumulator = 0;
    }

// === STAGE 1 HEAVY WIRE LOOM 5S BUILD TIMER & 1HZ OPERATION ===
    if (gameState.meta.currentStage === 1) {
        if (gameState.meta.heavyLoomBuilding) {
            gameState.meta.heavyLoomBuildRemaining = Math.max(0, (gameState.meta.heavyLoomBuildRemaining || 0) - 1);
            if (gameState.meta.heavyLoomBuildRemaining <= 0) {
                gameState.meta.heavyLoomBuildRemaining = 0;
                gameState.meta.heavyLoomBuilding = false;
                gameState.meta.heavyLoomBuilt = true;
                gameState.meta.heavyLoomActive = false;
                gameState.meta.heavyLoomProgress = 0;
                gameState.caps.wiringMax = Math.max(gameState.caps.wiringMax || 0, 200);
                gameState.caps.wireStorageCap = Math.max(gameState.caps.wireStorageCap || 0, 200);
                enforceBoundaries();
                writeLog("\u26A1 [SYSTEM] Heavy Wire Loom coupled to main drive shaft. Standing by in OFF mode.", "system");
            }
        }

        if (gameState.meta.heavyLoomBuilt && gameState.meta.heavyLoomActive) {
            const currentRpmForLoom = typeof gameState.meta.shaftRpm === "number" ? gameState.meta.shaftRpm : 0;
            const currentJoulesForLoom = gameState.resources ? (gameState.resources.joules || 0) : 0;

            if (currentRpmForLoom <= 0) {
                gameState.meta.heavyLoomActive = false;
                gameState.meta.heavyLoomProgress = 0;
                writeLog("\u26A0\uFE0F [ALERT] Drive shaft stalled at 0 RPM! Heavy Wire Loom clutch disengaged and switched to OFF.", "warning");
            } else if (currentJoulesForLoom < 20) {
                gameState.meta.heavyLoomActive = false;
                gameState.meta.heavyLoomProgress = 0;
                writeLog("\u26A0\uFE0F [ALERT] Bus-bar power depleted! Heavy Wire Loom tripped offline and switched to OFF.", "warning");
            } else {
                const wiringCap = Math.max(
                    (gameState.caps && typeof gameState.caps.wireStorageCap === "number") ? gameState.caps.wireStorageCap : 100,
                    (gameState.caps && typeof gameState.caps.wiringMax === "number") ? gameState.caps.wiringMax : 0
                );
                const currentWiringCount = gameState.resources.wiring || 0;

                if (currentWiringCount < wiringCap) {
                    gameState.resources.joules -= 20;
                    const clampedRpm = Math.max(0, Math.min(120, currentRpmForLoom));
                    const loomProgressStep = (typeof getStage1EffectiveLoomProgressPerTick === "function")
                        ? getStage1EffectiveLoomProgressPerTick(clampedRpm)
                        : (clampedRpm / 120);
                    gameState.meta.heavyLoomProgress = (gameState.meta.heavyLoomProgress || 0) + loomProgressStep;

                    while (gameState.meta.heavyLoomProgress >= 2 && gameState.resources.wiring < wiringCap) {
                        gameState.meta.heavyLoomProgress -= 2;
                        gameState.resources.wiring = Math.min(wiringCap, (gameState.resources.wiring || 0) + 1);
                    }
                }

                // DC Path Mechanical Drag (with DC_1 Accumulator Cell synergy if defined)
                if (gameState.meta.stage0_ideologicalChoice !== "A") {
                    const dcLoomDrag = (typeof getStage1DcLoomDrag === "function") ? getStage1DcLoomDrag() : 1;
                    const nextRpmAfterDrag = Math.max(0, (gameState.meta.shaftRpm || 0) - dcLoomDrag);
                    gameState.meta.shaftRpm = nextRpmAfterDrag;
                    if (nextRpmAfterDrag <= 0) {
                        gameState.meta.heavyLoomActive = false;
                        gameState.meta.heavyLoomProgress = 0;
                        writeLog("\u26A0\uFE0F [ALERT] Drive shaft stalled at 0 RPM! Heavy Wire Loom clutch disengaged and switched to OFF.", "warning");
                    }
                }
            }
        }

        if (typeof tickStage1Fork2 === "function") {
            tickStage1Fork2();
        }

        if (typeof tickStage1BranchTechs === "function") {
            tickStage1BranchTechs();
        }

        if (typeof tickStage1TrustAttacks === "function") {
            tickStage1TrustAttacks();
        }

        if (typeof tickStage1Defenses === "function") {
            tickStage1Defenses();
        }
    }

    // === STAGE 2 1HZ HOOK ===
    if (gameState.meta.currentStage === 2 && typeof tickStage2 === "function") {
        tickStage2();
    }

    // === STAGE 1 / STAGE 2 PASSIVE GENERATION ACCUMULATION ===
    let generatedJoules = 0;

    if (gameState.meta.currentStage === 2) {
        generatedJoules = 0;
    } else if (gameState.meta.currentStage === 1) {
        if (typeof getStage1EffectivePassiveJoules === "function") {
            generatedJoules = getStage1EffectivePassiveJoules();
        } else if (gameState.meta.hydroOnline) {
            const currentRpm = Math.max(0, Math.min(120, gameState.meta.shaftRpm || 0));
            generatedJoules = (currentRpm / 120) * 60;
        } else if (gameState.meta.flumeWheelActive) {
            generatedJoules = 50;
        } else if (gameState.meta.stage0_ideologicalChoice === "A" && gameState.meta.stage1CrateUnpacked) {
            const acGens = gameState.structures.acGenerators || 0;
            generatedJoules = acGens * 5;
        } else {
            generatedJoules = 0;
        }
    } else {
        if (gameState.meta.stage0_ideologicalChoice === "A") {
            const acGens = gameState.structures.acGenerators || 0;
            generatedJoules = acGens * 5;
        } else {
            const activeTurbines = gameState.structures.turbines ? gameState.structures.turbines.count : 0;
            generatedJoules = activeTurbines * 1;
        }
    }

    gameState.resources.joules += generatedJoules;

    if (gameState.meta.currentStage === 0 && typeof checkStage0MorseTrigger === "function") {
        checkStage0MorseTrigger();
    }
    
    // --------------------------------------
    // Part C: Automated Loom Processing Logic
    // --------------------------------------
    const loom = gameState.structures.automatedLoom;
    if (loom.built && !loom.isBroken && loom.tensionSetting !== "off" && gameState.resources.wiring < gameState.caps.wireStorageCap) {
        const activeConfig = LOOM_CONFIGS[loom.tensionSetting];
        
        if (gameState.resources.joules >= activeConfig.jouleDrain) {
            gameState.resources.joules -= activeConfig.jouleDrain;
            loomProgressMs += 1000;

            if (loomProgressMs >= activeConfig.wireIntervalMs) {
                loomProgressMs = 0;

                if (loom.tensionSetting === "high" && Math.random() < 0.10) {
                    loom.isBroken = true;
                    writeFlavorLog("loomSnap", "warning");
                } else {
                    gameState.resources.wiring += 1;
                    writeLog("Automated loom shuttle finishes cycle unit tracking block. Wire +1 produced.", "system");
                }
            }
        } else {
            writeLog("Loom system brownout: Field pressure falling below requirement metrics.", "warning");
        }
    }

    // --------------------------------------
    // Part D: Morse Decoder Timeline Progression Countdown
    // --------------------------------------
    if (gameState.meta.morseTriggered && !gameState.meta.morseDecoded) {
        if (typeof gameState.meta.morseCountdown !== "number" || isNaN(gameState.meta.morseCountdown)) {
            gameState.meta.morseCountdown = 30;
        }

        gameState.meta.morseCountdown--;

        if (gameState.meta.morseCountdown <= 0) {
            gameState.meta.morseDecoded = true;
            if (gameState.structures.morseReceiver) {
                gameState.structures.morseReceiver.activeDecoding = false;
            }
            
            if (markerMorseDecoding) markerMorseDecoding.classList.add("hidden");
            
            writeStoryLog("\uD83D\uDCE1 SIGNAL FULLY DECODED. Open transmission lines from Poughkeepsie Station are requiring immediate field response commands.", "unlock");

            // Force dynamic overlay display toggle on tick completion
            if (panelMorseEncounter) {
                panelMorseEncounter.classList.remove("hidden");
            }
        }
    }

    // --------------------------------------
    // Part D2: Departure Morse Decoder Timeline Progression Countdown
    // --------------------------------------
    if (gameState.meta && gameState.meta.departureMorseTriggered && !gameState.meta.departureMorseDecoded) {
        if (typeof gameState.meta.morseCountdown !== "number" || isNaN(gameState.meta.morseCountdown)) {
            gameState.meta.morseCountdown = 30;
        }

        gameState.meta.morseCountdown--;

        if (gameState.meta.morseCountdown <= 0) {
            gameState.meta.departureMorseDecoded = true;
            if (!gameState.structures) gameState.structures = {};
            if (!gameState.structures.morseReceiver) gameState.structures.morseReceiver = { built: true, activeDecoding: false };
            gameState.structures.morseReceiver.activeDecoding = false;

            if (markerDepartureMorseDecoding) markerDepartureMorseDecoding.classList.add("hidden");

            // Evaluate ideological choice path and write verbatim intercept message
            if (gameState.meta.stage0_ideologicalChoice === "A") {
                writeLog("\u26A1 INCOMING MORSE [SIGNAL-NORTH]\nFROM: POUGHKEEPSIE STATION RELAY\nRE: LONG-ISLAND SIGNAL DETECTED\n\"WARDENCLYFFE: YOUR RIPPLE IS BLINDING ON OUR DIALS. TRUST MOBILIZING FROM NYC TO PIN YOUR POSITION. SEAL COATINGS. BOOT AUTO-PILOT RELAYS. PACK AC GENERATORS AND HEAVY WIRE TO FREIGHT LINE IMMEDIATELY. HUDSON RIVER MILLHOUSE READY. MOVE NORTH.\"", "unlock");
            } else {
                writeLog("\u26A1 INCOMING MORSE [SIGNAL-NORTH]\nFROM: POUGHKEEPSIE STATION RELAY\nRE: MASKED DROP DETECTED\n\"WARDENCLYFFE: HEAVY STATIC DROP DETECTED. EXCELLENT ISOLATION MASKING, BUT LOCAL SCOUTS CONDUCTING BLOCK-BY-BLOCK GRID AUDITS. LOCK CELLAR VAULTS TO AUTO-PILOT. PACK CHARGED LEYDEN JARS AND HEAVY WIRE TO NORTHERN FREIGHT. HUDSON RIVER MILLHOUSE CLEAR. MOVE NORTH.\"", "unlock");
            }

            // Unlock and reveal transport crate only after departure signal processing
            if (gameState.crate) {
                gameState.crate.unlocked = true;
            }
        }
    }

    // --------------------------------------
    // Part E: Edison Trust Raid Scheduler Logic
    // --------------------------------------
    if (gameState.combat.trustActivated && !gameState.meta.victoryAchieved) {
        gameState.combat.nextAttackTime--;
        if (gameState.combat.nextAttackTime <= 0) {
            gameState.combat.underAttack = true;
            gameState.combat.attackCountdown = 10;
            
            const msgIndex = Math.floor(Math.random() * ATTACK_MESSAGES.length);
            writeLog(`⚠ EXTRALIEGAL ATTACK: ${ATTACK_MESSAGES[msgIndex]} Stored resources damaged!`, "warning");

            let lossWiring = (gameState.meta.stage0_ideologicalChoice === "A") ? 5 : 3;
            const jBoxes = gameState.structures.junctionBox.count || 0;
            if (jBoxes > 0) {
                lossWiring = Math.max(0, Math.floor(lossWiring / (2 * jBoxes)));
            }
            gameState.resources.wiring -= lossWiring;

            const fCages = gameState.structures.faradayCages || 0;
            const safetyBuffer = fCages * 15;
            const baseIntervalWindow = (gameState.meta.stage0_ideologicalChoice === "A") ? 30 : 45;
            gameState.combat.nextAttackTime = baseIntervalWindow + safetyBuffer + Math.floor(Math.random() * 20);
        }
    }

    // --------------------------------------
    // Part F: Global Build Queue Cooldown Decrement & Completion
    // --------------------------------------
    if (buildCooldownRemaining > 0) {
        buildCooldownRemaining--;
        
        // Only update button text if the active queued job is an AC_GEN or LEYDEN_JAR
        const activeJob = gameState.queues.constructionJobs[0];
        const jobId = activeJob ? activeJob.id : "";

        if (buildCooldownRemaining > 0) {
            if (jobId === "AC_GEN" && btnBuildAcGen) {
                const btnText = btnBuildAcGen.querySelector(".btn-text");
                if (btnText) btnText.innerText = `[ Assembling... ${buildCooldownRemaining}s ]`;
            } else if (jobId === "LEYDEN_JAR" && btnBuildLeyden) {
                const btnText = btnBuildLeyden.querySelector(".btn-text");
                if (btnText) btnText.innerText = `[ Assembling... ${buildCooldownRemaining}s ]`;
            }
        } else {
            // Reset specific structure button labels upon queue completion
            if (btnBuildAcGen) {
                const btnText = btnBuildAcGen.querySelector(".btn-text");
                if (btnText) btnText.innerText = "[ BUILD AC GENERATOR ]";
            }
            if (btnBuildLeyden) {
                const btnText = btnBuildLeyden.querySelector(".btn-text");
                if (btnText) btnText.innerText = "[ BUILD LEYDEN JAR ]";
            }

            // Process job from gameState.queues.constructionJobs queue
            if (gameState.queues.constructionJobs && gameState.queues.constructionJobs.length > 0) {
                const job = gameState.queues.constructionJobs.shift();
                if (typeof job.onComplete === "function") {
                    job.onComplete();
                }
            }
        }
    }

    // === STAGE 1 FLUME RETROFIT 30S COUNTDOWN ===
    if (gameState.meta.currentStage === 1 && gameState.meta.flumeRetrofitActive && !gameState.meta.flumeRetrofitCompleted) {
        if (typeof gameState.meta.flumeRetrofitRemaining !== "number" || isNaN(gameState.meta.flumeRetrofitRemaining)) {
            gameState.meta.flumeRetrofitRemaining = 30;
        }

        gameState.meta.flumeRetrofitRemaining--;

        if (gameState.meta.flumeRetrofitRemaining <= 0) {
            gameState.meta.flumeRetrofitRemaining = 0;
            gameState.meta.flumeRetrofitActive = false;
            gameState.meta.flumeRetrofitCompleted = true;
            gameState.meta.flumeWheelActive = true;
            gameState.meta.hydroOnline = true;
            gameState.meta.shaftRpm = 24;
            gameState.meta.siltDecayAccumulator = 0;
            gameState.meta.siltDragAccumulator = 0;
            gameState.meta.clearGratesCooldown = 0;
            gameState.meta.flumeGateUnlocked = false;
            gameState.meta.flumeGateMode = "NOMINAL";
            gameState.meta.siltChoked = false;
            gameState.meta.escalation100AlertFired = false;

            if (gameState.structures) {
                if (gameState.structures.turbines) gameState.structures.turbines.count = 0;
                gameState.structures.acGenerators = 0;
                gameState.structures.leydenJars = 0;
                gameState.structures.faradayCages = 0;
                if (gameState.structures.junctionBox) {
                    gameState.structures.junctionBox.built = false;
                    gameState.structures.junctionBox.count = 0;
                }
                if (gameState.structures.automatedLoom) {
                    gameState.structures.automatedLoom.built = false;
                    gameState.structures.automatedLoom.count = 0;
                    gameState.structures.automatedLoom.tensionSetting = "off";
                    gameState.structures.automatedLoom.isBroken = false;
                }
            }

            gameState.caps.joulesMax = 2000;
            enforceBoundaries();

            if (gameState.meta.stage0_ideologicalChoice === "A") {
                writeLog("\uD83D\uDCA5 [ALERT] Flume drive coupled! Sudden hydraulic torque surges back through the bus-bar. Imported AC Generators sheared and burned out. Hydro-intake now sole passive source.", "warning");
            } else {
                writeLog("\uD83D\uDCA5 [ALERT] Flume drive coupled! Violent shaft vibration shatters the glass Leyden Jar banks. Acid and brine lost to the floorboards. Hydro-intake now sole passive source.", "warning");
            }

            writeLog("\u26A1 [SYSTEM] Hudson drive shaft engaged. Primary bus-bar capacity expanded to 2kJ. Kinetic Momentum tracking online (20% RPM). River silt causing intake drag\u2014clear grates to build shaft speed.", "system");
        }
    }

    // --------------------------------------
    // Part G: Win Condition Evaluation
    // --------------------------------------
    const acGens = gameState.structures.acGenerators || 0;
    const activeTurbines = gameState.structures.turbines ? gameState.structures.turbines.count : 0;

    if (gameState.meta.stage0_ideologicalChoice === "A" && acGens >= 5 && gameState.resources.wiring >= 40) {
        if (!gameState.meta.victoryAchieved) {
            writeLog("\uD83C\uDFC6 VICTORY ACHIEVED! Alternating Current power grid fully stabilized and secured against Edison Trust interference!", "milestone");
        }
        gameState.meta.victoryAchieved = true;
        // crate unlock deferred to departure Morse intercept decode completion
    } else if (gameState.meta.stage0_ideologicalChoice === "B" && activeTurbines >= 10 && gameState.resources.wiring >= 30) {
        if (!gameState.meta.victoryAchieved) {
            writeLog("\uD83C\uDFC6 VICTORY ACHIEVED! Isolated Direct Current micro-grid completely fortified and operational!", "milestone");
        }
        gameState.meta.victoryAchieved = true;
        // crate unlock deferred to departure Morse intercept decode completion
    }

    /* --- STAGE 0 DEPARTURE MORSE TRIGGER CALL --- */
    if (typeof checkDepartureMorseTrigger === "function" && gameState.meta.currentStage === 0) {
        checkDepartureMorseTrigger();
    }

    // === STAGE 1 OPENING CRISIS & HEAVY WIRE LOOM UNLOCK CHECKS ===
    checkStage1OpeningCrisis();

    if (
        gameState.meta.currentStage === 1 &&
        gameState.meta.hydroOnline &&
        !gameState.meta.heavyLoomUnlocked &&
        (gameState.resources.joules || 0) >= 1000
    ) {
        gameState.meta.heavyLoomUnlocked = true;
        writeLog("\uD83D\uDD0C [UNLOCK] Water-driven drawing bench coupled to main shaft. [ HEAVY WIRE LOOM ] ready to convert river wattage into heavy spools.", "unlock");
    }

    renderUI();

}, SYSTEM_TICK_RATE_MS);

// === STAGE 1 UNIFIED 100-WIRE THRESHOLD EVALUATOR ===
function checkStage1OpeningCrisis() {
    if (!gameState.meta || gameState.meta.currentStage !== 1) return;
    if (!gameState.meta.stage1CrateUnpacked) return;
    if (gameState.meta.stage1FlumeWheelUnlocked) return;

    const currentWiring = gameState.resources ? (gameState.resources.wiring || 0) : 0;

    if (currentWiring >= 100) {
        gameState.meta.stage1CrisisTriggered = true;
        gameState.meta.stage1FlumeWheelUnlocked = true;
        writeLog("\u26A1 [UNLOCK] 100 Copper Spools staged. Enough heavy gauge to rig the river intake. [ RETROFIT FLUME WHEEL ] blueprint unlocked.", "unlock");
    }
}

// Initial Startup Execution (runs once all scripts have loaded)
window.addEventListener("DOMContentLoaded", () => {
    writeStoryLog("System initialization sequence complete. Field station primary terminal online.", "system");
    renderUI();
});