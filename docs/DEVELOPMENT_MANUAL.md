# Wardenclyffe Field Station: Master Development Manual

This master manual unifies the technical file architecture, layout specifications, mechanical engines, narrative walkthroughs, and current milestone logs for **Wardenclyffe Field Station**. It serves as the single source of truth for the project's technical framework, operational history, and ongoing gameplay experiments.

---

## 1. CODEBASE & INTERFACE ARCHITECTURE

### A. Three-File System Map
The codebase is intentionally separated into three clean, native standard files to optimize local execution and ease of management on Chromebook viewports:
1. **`index.html` (The Structure):** Defines the hard physical layout grid, structural buttons, text injection nodes, and hidden overlay panels.
2. **`style.css` (The Presentation):** Handles the terminal aesthetic, applying a 512px width constraint to emulate a phone screen, text glowing shadows, animation clocks, and color variables.
3. **`script.js` (The Logic):** Encapsulates the master `gameState` tree, hooks player button actions, tracks processing intervals, and manages the 1Hz heartbeat loop.

### B. Viewport Modules & Visual Geometry
The mobile interface divides the 512px application frame vertically into five distinct modules:
* **The Fixed Header HUD:** Contains the station visual banner and a live layout connector mapping `LOCAL GRID STATUS` (`OFFLINE`, `OPERATIONAL POWERED`, or `SABOTAGED LOCKOUT`). It includes the `#alert-banner` element which forces itself onto the top layer of the layout during decoding sequences (Cyan highlight) or attacks (Ember Red).
* **The Terminal Log Box (`#terminal-log`):** A fixed 160px high viewport window with a hidden scrolling layout. It continuously accepts stylized diagnostic logging text (`log-system`, `log-action`, `log-unlock`, `log-warning`) and automatically forces its scrollbar position downward to lock onto incoming entries.
* **The Resource Readout Dashboard (`.stats-grid`):** A CSS Grid module displaying primary player assets (Joules, Wiring, and a variable tracking element whose title changes text dynamically from `TURBINES` to `AC GENS` depending on technological branching alignment).
* **The Actions Panel (`.actions-panel`):** A linear vertical stack acting as the core control panel. Interactive elements, card grids, and speed selectors use the `.hidden` class utility properties to seamlessly toggle into and out of visibility depending on resource thresholds.
* **The Lower Quick-Stats Bar (`.game-footer`):** A fixed footer panel positioned at the bottom margin edge tracking raw integer readouts, generation scales, active threat warnings (`TRUST ⚠`), and defense infrastructure assets.

### C. Viewport Scroll Alert Banner Logic
* **Trigger Mechanics:** Evaluated inside the core `writeLog()` pipeline. If an incoming entry carries a high-priority structural class (`log-system`, `log-unlock`, `log-warning`) and the `#terminal-log` container is detected outside the active visual viewport boundaries, the `.scroll-alert-banner` is toggled into active visibility.
* **Exclusion Constraints:** Routine manual interaction events (e.g., direct kinetic cranking or manual wire forging) are strictly blacklisted from the trigger check to prevent banner notification spam during early game grinding.
* **Dismissal Loop:** Bound to a click event listener on the banner element. Clicking initiates a smooth scroll interpolation forcing the player's viewport back to the top terminal layout, instantly clearing the banner's active visibility state.

---

## 2. THE MECHANICAL ENGINE & BALANCE ARCHITECTURE

### A. The 1Hz Core Loop
The game relies completely on a single master background heartbeat loop (`setInterval`) running exactly every 1000 milliseconds to handle calculations. This single tick coordinates three main automated functions:
1. **Passive Generation:** Automatically computes current generator counts and injects extra power directly into core reserves (`gameState.resources.joules += generatedJoules`).
2. **Loom Timeline Tracking:** Advances processing clock metrics (`loomProgressMs += 1000`) if power supplies satisfy active consumption costs.
3. **Hostile Scheduler Tracking:** Decrements background encounter clocks and checks if countdown variables have cleared out.

### B. Boundary Conditions & Logistics Constraints
To prevent processing errors, the engine cross-checks and clamps variables using an explicit constraint block (`enforceBoundaries()`) before rendering the visual screen:
* **Joule Containment Ceiling:** Raw power cannot naturally pass its active storage array cap (initially 100 Joules, expanding to 150J via Path A or 200J via Path B Leyden Jars). Surplus power is vented.
* **Logistics Warehouse Cap:** Wire items cannot exceed active structural rack capabilities (initially 20 spools). When full, manual forging is blocked, automated loops halt tracking, and a bright flashing text alert (`#banner-logistics-blocked`) pops onto the dashboard screen.

### C. Automated Pneumatic Loom Metrics
Once built, the loom automates wire production by tracking progress intervals against a set power drain:
* **LOW Tension:** Drains `2 Joules/sec`. Spools `1 Wire every 10 seconds`. Features a 0% mechanical snap risk.
* **MED Tension:** Drains `5 Joules/sec`. Spools `1 Wire every 5 seconds`. Features a 0% mechanical snap risk.
* **HIGH Tension:** Drains `15 Joules/sec`. Spools `1 Wire every 2 seconds`. Carries a continuous **10% random chance to snap** on every 2-second completion check.
  * **The Snap Event:** If a failure occurs, the loom changes its visual text tracker to a red `BROKEN/HALT` and freezes all production progress indicators. It displays a `[ REPAIR LOOM ]` button, requiring a manual expenditure of 10 Joules to reset tracking clocks and re-thread the machinery.

### D. Stage 0 Mechanical Lifecycle
The primary gameplay loop transitions through four distinct execution states based on resource accumulation, ideological selection, and threat mitigation:
STATE 0: STATIC CHILL
│  (Manual Crank Dynamo ──► Generates Joules)
▼
STATE 1: THE SPARK-GAP RECEIVER
│  (Accumulate 10 Wiring ──► Build Bluff-Side Turbine ──► Passive Joule Gen)
│  (Reach 50 Joules ──► Trigger Morse Code Decryption Timer)
▼
STATE 2: THE IDEOLOGICAL FORK
├──► [PATHWAY A: ACCEPT POUGHKEEPSIE TERMS] (AC Grid Setup)
└──► [PATHWAY B: REJECT THE TERMS]          (DC Grid Isolation)
▼
STATE 3: DEFENSIVE ENGAGEMENT
│  (Automated Edison Trust Sabotage Events Trigger)
│  (Player builds Path-Specific defenses to maintain Grid Stability)
▼
STATE 4: REGIONAL STABILIZATION
│  (Fulfill Stage Win Requirements)
└──► [ACTIVATE EXPEDITION CRATE] ──► Migration Sequence to Stage 1

---

## 3. GAMEPLAY WALKTHROUGHS & REGIONAL LOOPS

### Stage 0: Wardenclyffe (The Reboot)
* **Theme:** Kinetic friction, dead silence, and awakening ancient technology.
* **Initial State:** The viewport renders a completely blank terminal window, a Status HUD showing `LOCAL GRID STATUS: OFFLINE`, and a single active button: `[ CRANK DYNAMO ]`. 

#### Phase 1: The First Spark
The player manually cranks the dynamo. Every tap increments `joules`. If clicked at or above the starting `100J` containment ceiling, a conditional gate blocks production text and logs: `\u26A0\uFE0F Joule containment ceiling reached. Excess energy vented.` At 20 Joules, `[ FORGE COPPER WIRING ]` unlocks. The player pieces together raw wire spools. At 10 Wiring, `[ ASSEMBLE BLUFF-SIDE TURBINE ]` unlocks, establishing the station's first passive 1Hz automated generation tick (+1 J/sec).

#### Phase 2: The Decryption Banner
The exact moment the station reaches **50 Joules**, the receiver triggers an intercept event. The top viewport panel overrides with a scrolling cyan alert: `\uD83D\uDCE1 ►NEW SIGNAL INCOMING`. A 30-second countdown initializes. The player is forced to monitor the feed while maintaining manual resource harvesting loops. When the timer hits zero, a high-priority blueprint choice card is presented.

#### Phase 3: The Ideological Divergence
* **PATHWAY A: Alternating Current (Accept Poughkeepsie's Terms)**
  * **Narrative:** The player signs a transmission pact with the distant Poughkeepsie Station Relay.
  * **Immediate Effect:** The baseline Joule storage capacity ceiling instantly scales from 100J up to **150J**, clearing physical limits to handle high-voltage distribution.
  * **Unlocks:** Access to the automated **Pneumatic Loom** (converts Joules to Wire) and the **Wire Spool Rack** upgrade (costs 80 Joules / 10 Wiring; expands wire storage cap by +20).
  * **The Threat:** Active **Edison Trust Sabotage Attacks** fire via the 1Hz loop, attempting to steal wire or force short circuits.
  * **Win Condition:** Stabilize **5 AC Generators** and accumulate **40 stored Copper Wires**.

* **PATHWAY B: Direct Current (Reject the Terms)**
  * **Narrative:** The player rejects external corporate and relay alliances, locking down the station into a highly insulated, self-reliant loop.
  * **Immediate Effect:** Unlocks immediate local storage expansions via the **Leyden Jar Battery** bank, scaling the Joule capacity dynamically (+100J per Leyden Jar) without relying on external network relays.
  * **Unlocks:** Access to the heavy-gauge **Manual Drawing Bench** and specialized **Insulated Ground Shields** to entirely nullify incoming espionage vectors.
  * **The Threat:** Intense **Grid Overload snaps**, causing structural wire degradation if passive automated generation loops run unmonitored.
  * **Win Condition:** Establish **4 DC Dynamo Shunts** and hold **35 Insulated Wires** inside stabilized local cells.

#### Phase 4: Regional Migration
Upon fulfilling the chosen pathway requirements, the main interaction panel switches to a single flashing interface link: `[ INITIALIZE EXPEDITION CRATE ]`. Clicking this button triggers the Migration Sequence: current local infrastructure variables are scuttled, specialized inventory data is packed into a transportable matrix state, and the viewport updates to load **Stage 1: Poughkeepsie (The Kinetic Generation)**.

  - [ ] **Stage 0 Refactor - Identifier Cleanup:** Rename legacy `morseChoice` variables to `stage0_ideologicalChoice` and eliminate remaining JS backend `coil` schema references in favor of stage-specific turbine names.
- [ ] **Expedition Packing Mechanics:** Implement the `PACK TRANSPORT CRATE` interface panel upon Stage 0 victory conditions.
  - Separate active inventory state from packed crate inventory state.
  - Implement minimum operational safeguards (prevent packing core win-condition tech).
  - Dynamically recalculate power generation/storage upon packing active units.
  - Toggle `LAUNCH EXPEDITION` and `ADD` button states based on floor/ceiling caps.
- [ ] **Relocation Pressure Mechanics:** Integrate the Poughkeepsie incoming Morse dispatch, decoding window, and packing-phase threat escalation.

### Expedition Logistics & State Separation Rules
* **Active vs. Packed State:** Structures exist in two distinct namespaces within `gameState`:
  * `gameState.structures[item]`: Active on the field; contributes to 1Hz generation/storage ticks.
  * `gameState.crate[item]`: Stowed in transport; yields zero field power but carries over to Stage 1.
* **Operational Minimum Lock:** Victory-triggering structures built during Stage 0 are flagged as operational baselines and cannot be packed into the crate. Only newly constructed units beyond the operational threshold can be stowed.
* **Dynamic Tick Recalculation:** Packing an active unit immediately decrements `gameState.structures[item]`, dynamically lowering 1Hz energy generation/storage rates without resetting unlocked game flags or event triggers.
  
---

## 4. MILESTONE LOGS & GAMEPLAY DESIGN TRACKS

### Milestone 1: Core Engine Porting & Mobile Validation (May 2026)
* **Operational Summary:** Successfully ported the game structure away from complex React framework wrappers and simplified it into clean native HTML/CSS/JS files. Verified layout scaling inside Chromebook local server viewports and mobile phone tunnels.
* **Observations on Initial Balance Math:**
  * Manual clicking ratios feel tight; requiring 10 clicks to forge a wire means early automation choices feel highly impactful.
  * High-tension loom adjustments require active screen attention due to the sudden 10% snap lottery. This introduces a great risk-vs-reward loop before automation takes over.
* **Resolved Structural Syntax Errors:** Cleared up a series of open bracket errors inside the main user interface renderer and synchronized caching selector names (`elJoules`, `elWiring`) across files to protect script loading. Cleaned corrupt character symbols out of background logs to ensure clean unicode display on mobile web layers.

### Milestone 2: Balance Pass & Tech Refinement (May 2026)
* **Operational Summary:** Standardized the early progression timeline. Re-anchored the spark-gap receiver sequence to execute immediately upon crossing the 50 Joule landmark.
* **Cleaned Redundancies:** Stripped out repetitive walkthrough rules from historic logs to make documentation completely streamlined and lightweight.

### Milestone 3: Path B Requirements & UI Improvements (May 2026)
* **Operational Summary:** Path B (the DC technology) creates the initial Leyden Jar and increases max Joules to 200J. Subsequent Leyden Jars increase max Joules by +100J for each additional jar.
* **User Interface Improvements:** Buttons for technology that has been unlocked, but lacks required resources are dimmed. When resources become available, the button displays normally and activates with a visual fading effect.

### Milestone 4: The New York State Expansion Blueprint (June 2026)
* **Operational Summary:** Officially decoupled the core engine from a single-site design and mapped out a multi-stage regional progression framework across four New York locations. 
* **Design Breakthroughs:** Established a definitive 8-step regional gameplay loop (Arrive, Build, Decrypt, Branch, Survive, Monolith, Stabilize, Migrate) and structured a 3-fork ideological narrative tree yielding 8 distinct endpoints.
* **Architectural Impact:** Planned 1Hz loop modifications to act as a regional state machine, dynamically swapping resource labels (e.g., Hydro-Buoys vs. Vault Banks) based on player tech-branching decisions.

### Milestone 5: UI Viewport Tracking & Capacitor Logic Tuning (June 2026)
* **Operational Summary:** Successfully designed and deployed a live viewport-tracking notification banner for mobile/Chromebook screen optimization. Restructured Path A execution sequences to allow safe inventory capacity overshoots during high-energy discharges.
* **Resolved Structural Syntax Errors:** 
  * Fixed an issue where the global `enforceBoundaries()` loop prematurely clipped inventory gains back down to the baseline warehouse cap. Updated `btnOvercharge` to dynamically expand `wireStorageCap` at the moment of discharge.
  * Corrected an AI reference drift loop during the sandbox session by enforcing a strict script re-upload check, validating variable alignment before finalizing code injection blocks.

### Milestone 6: Poughkeepsie Tech Alignment & Kinetic Overflow Fix (June 2026)
* **Poughkeepsie Narrative Integration:** Updated early-stage Morse reception logs, transitioning text references from "Station Omaha" to "Poughkeepsie Station" to bridge Stage 0 with the regional New York State expansion.
* **Encoding Stabilization:** Standardized all narrative script event logs to utilize native 16-bit JavaScript Unicode escape sequences (`\uD83D\uDCE1` for Radio Towers, `\u26A1` for High Voltage, `\u26A0\uFE0F` for Warning Signs) rather than raw graphical emojis, preventing paste corruption inside VS Code.
* **AC Path Economic Balance:** Resolved Stage 0 structural soft-locks by lowering purchase thresholds for `Build Wire Spool Rack` to 80 Joules and 10 Wiring. Patched Alternating Current (AC) tech branch selection to instantly scale base Joule storage to 150 Joules upon choice confirmation.
* **Kinetic Crank Gatekeeper Bugfix:** Corrected an issue where manual dynamo clicks blindly reported energy production at max capacity. Built a conditional gate checking current resource ceilings before logging text; clicking at or above capacity now blocks standard output and triggers a distinct warning: `\u26A0\uFE0F Joule containment ceiling reached. Excess energy vented.`

### Milestone 7: Asynchronous Construction Queues & Scalable Engine Core (June 2026)
* **Global Construction Cooldown:** Implemented a global 5-second structural queue lockout to simulate construction assembly times for advanced layout items (e.g., AC Generators and Leyden Jar Batteries). Integrated tracking state into the 1Hz heartbeat loop, forcing affected button labels to dynamically render live countdown strings (e.g., `[ Assembling... 5s ]`) and dimming opacity to `0.35` during construction.
* **Asynchronous Resource Yield Modification:** Patched an exploitation vector where permanent structural state modifications applied instantly at the start of a countdown. Restructured click handlers to execute resource cost deductions upfront, while deferring structural state rewards until the master countdown explicitly completes at zero.
* **Object-Oriented Callback Architecture:** Future-proofed the 1Hz master engine loop for upcoming multi-stage progression (Stages 1–4) by eliminating rigid, hardcoded string-matching tags. Transitioned the build queue state to accept an object-oriented payload containing an executable anonymous completion function (`onComplete`).

### Milestone 8: Full State Encapsulation Refactor (August 2026)
* **Operational Summary:** Completed a comprehensive 3-step engine refactor, eliminating over 25 loose global variables in favor of a single, deeply nested `gameState` source-of-truth object tree (`gameState.resources`, `gameState.caps`, `gameState.structures`, `gameState.queues`, `gameState.combat`, `gameState.meta`, `gameState.uiState`).
* **Architectural Breakthroughs:**
  * **Unified State Management:** Bound all early-game mechanics—including the Pneumatic Loom (tension settings and 10% snap lottery), Bluff-side Turbines, 50-Joule Morse code intercept, and Path A/B branching—directly to the encapsulated state tree.
  * **Asynchronous Queue Synchronization:** Standardized global build queues to execute callbacks using structural payload references, ensuring UI rendering updates cleanly across tick intervals.
  * **Zero Global Pollution & Controlled Persistence:** Cleaned the global scope in `script.js` to ensure 100% data encapsulation. While `gameState` is engineered for instant `JSON.stringify()` serialization, `localStorage` auto-saving is intentionally kept disabled during development to allow instant browser-refresh resets on mobile/Chromebook viewports without DevTools.

### Milestone 9: Coastal Wind Realignment & Interface Polish (August 2026)
* **Narrative & UI Terminology Realignment:**
  * Replaced early Stage 0 passive power generation references from "Tesla Coil" to "Bluff-Side Turbine" across `index.html`, `style.css`, and `script.js`[cite: 4].
  * Reserved true Tesla Coils as high-tier late-game payoffs while re-anchoring early power generation in coastal wind energy[cite: 4].
  * Updated dashboard trackers (`TURBINES`), construction button text (`[ ASSEMBLE BLUFF-SIDE TURBINE ]`), and terminal `writeLog()` entries to describe mounting turbines along coastal cliffs[cite: 4].
* **Codebase Identifier Standardization:**
  * Eliminated legacy naming debt by updating HTML element IDs (`#btn-assemble-coil` ──► `#btn-build-turbine`)[cite: 4].
  * Synchronized JS DOM selector variables (`btnBuildTurbine`), render conditionals, click listeners, and Path B state handlers without impacting 1Hz tick logic or Morse code timers[cite: 4].
* **Warehouse Expansion UI Feedback Fix:**
  * Fixed an opacity bug where the Warehouse Expansion Spool-Rack button (`#btn-expand-warehouse`) remained fully lit when resources were insufficient[cite: 4].
  * Injected an explicit boundary check into `renderUI()` to dim the button to `0.35` opacity whenever Joules (< 80) or Wiring (< 10) drop below construction thresholds[cite: 4].
 
### Milestone 10: Pneumatic Loom Power Switch & Tension Architecture (August 2026)
* **Unified Control Selector:** Added a 4-button power/speed selector (`[ OFF ]`, `[ LOW ]`, `[ MED ]`, `[ HIGH ]`) to `index.html` and adjusted CSS grid sizing for the 512px layout frame.
* **Default Off State Initialization:** Configured `LOOM_CONFIGS` and `btnBuildLoom` handlers to initialize newly constructed looms in a safe `'off'` standby state (0J/s drain), eliminating early-game energy-drain races against manual cranking.
* **State-Shift Clock Reset:** Enforced strict timer resets inside `setLoomTension()`, clearing active progress (`loomProgressMs = 0`) whenever switching between any speed state (e.g., `OFF` to `LOW`, or `MED` to `OFF`).
* **Heartbeat Skip & UI Synchronization:** Updated the 1Hz heartbeat loop to skip power consumption, progress checks, and snap lottery calculations when turned `OFF`. Integrated dynamic status indicators (`STANDBY (OFF)` in red vs. `RUNNING ([MODE])` in cyan) inside `renderUI()` and standardized crash logs with 16-bit JavaScript Unicode (`\uD83D\uDCA5`)[cite: 1].

### Milestone 11: Terminal Message Engine Refactor - Pass 1 & Pass 2 (August 2026)
* **Deduplication & Counter Stacking:** Encapsulated tracking variables inside `gameState.uiState` to eliminate redundant log DOM nodes. Sequential identical messages now dynamically render inline counter badges (`[x2]`, `[x3]`) styled with amber contrast.
* **Smart Scroll Retention:** Integrated a 30px bottom-boundary calculation inside `writeLog()`. Locked auto-scroll fires when the player is reading at the bottom, while scroll position is held steady when players manually scroll up to review past narrative entries[cite: 1].
* **Atmospheric Flavor Pools & Taxonomy API:** Introduced `FLAVOR_POOLS` containing randomized Tesla-punk flavor text arrays for high-frequency actions (`crank`, `forgeWire`, `turbine`, `loomSnap`). Built `writeFlavorLog()` and `writeStoryLog()` wrappers to decouple mechanical feedback from unique narrative milestones[cite: 1, 2].
* **Unicode Encoding Hardening:** Enforced strict 16-bit JavaScript Unicode escape sequences (`\u26A0\uFE0F`, `\uD83D\uDCA5`, `\uD83D\uDCE1`) across all system logs to prevent symbol corruption[cite: 1].

### Milestone 12: Stage 0 Identifier Standardization & Schema Disambiguation (September 2026)
* **Stage-Scoped Branch Identifiers (Sub-Pass A):** Replaced legacy `morseChoice` DOM containers and state keys with `stage0_ideologicalChoice` across `index.html` and `script.js`. This isolates Stage 0's ideological decision tree and prevents namespace collisions with future regional intercepts.
* **Turbine Schema Isolation (Sub-Pass B):** Standardized Stage 0 wind generation under `gameState.structures.turbines`. Removed legacy backend `coil` references from 1Hz production ticks, resource cost logic, and UI render checks, reserving "coil" strictly for high-tier late-game Tesla structures and preventing collisions with Stage 1 Hydro-Turbines.

### Milestone 13: Expedition Transport Crate & Inventory Packing Engine (September 2026)
* **Transport Crate Panel Integration:** Added `#panel-transport-crate` to `index.html` and `style.css` with branch-specific floor/ceiling tracking for the upcoming move from [Tesla Science Center] to [Poughkeepsie].
* **Operational Reserve Lock:** Implemented state checks in `script.js` to safeguard baseline operational inventory (Path A: 40 Wires / 5 AC Generators; Path B: 30 Wires), preventing victory-critical structures from being stowed into the transport crate.
* **Dynamic Capacity Recalculation:** Stowing Leyden Jars (Path B) dynamically recalculates `joulesMax` storage capacity in real-time while deducting active field generators from 1Hz power generation ticks.
* **Launch Validation:** Bound `[ LAUNCH EXPEDITION ]` to validate Crate Floor minimums, rendering explicit reserve warnings (`RESERVE REQ: X`) and emitting 16-bit JavaScript Unicode milestone events (`\uD83C\uDFC6`, `\uD83D\uDE80`).

### Milestone 14: Pass A UI Cleanups, Wire Rack Caps, & Vertical Loom Upgrades (September 2026)
* **UI Streamlining:** Converted `#btn-capacitor-discharge` to hidden state during Stage 0 to reserve high-voltage overcharge mechanics for future combat/defense phases.
* **Escalating Storage Caps:** Implemented 5-tier Wire Rack storage progression (20 to 100 Wires max) with 5-second build timers and escalating Joules costs (15J, 30J, 50J, 75J, 110J) designed to stay below the 150J hard cap. DOM buttons auto-remove upon reaching 100 max capacity.
* **Vertical Structure Upgrade Engine:** Built 3-tier vertical upgrade pipeline for the Pneumatic Loom (OFF/LOW ──► MED ──► HIGH). Added tier validation guards to `setLoomTension()` to prevent premature speed selection before spending upgrade costs.
* **Unicode Safety:** Revalidated all UI icon strings to strictly enforce 16-bit JavaScript Unicode escape sequences (`\u26A0\uFE0F`, `\uD83D\uDCE1`).
  

### Milestone 15:  Stage 1 Transition & Opening Hydro Loop (September 2026)

* **Stage 0 Departure Morse Signal Intercepts:**
  * Implemented 30-second Morse signal decode countdown sequence triggered upon fulfilling Stage 0 stabilization requirements.
  * Added path-dependent incoming dispatches from Poughkeepsie Station Relay (Path A vs. Path B) to signal the migration north and unlock the Stage 0 Expedition Transport Crate.
* **Stage 1 Migration & Layout Reset:**
  * Integrated `launchExpedition()` stage transition handler, advancing game state to Stage 1 (`gameState.meta.currentStage = 1`).
  * Implemented transition UI wipe sequence—clearing Wardenclyffe-specific building cards while preserving the Header HUD, Terminal Viewport, Footer, and permanent `CRANK DYNAMO` button (NOT PRESENT YET).
  * Added initial Stage 1 transition dispatches (Dispatch 2.01: Bunker Seal & Dispatch 2.02: Poughkeepsie Field Office Arrival).
* **Unpacking & Asymmetric Crisis Loops:**
  * Created `unpackExpeditionCrate()` handler to process imported crate inventory, (STOPPED HERE, FURTHER DEVELOPMENT NEEDED)
* **UI Systems & Priority Cleanup:**
  * Decoupled construction job cooldown timers across structure panels to prevent build-time cross-contamination between Wire Spool Racks, Leyden Jars, and AC Generators.
  * Established strict `#alert-banner` rendering priority hierarchy (Edison Sabotage > Stage 0 Departure Morse > Initial Station Morse > Terminal Viewport Scroll Alert).

### Milestone 16: 4-Module Codebase Refactor (Late 2026)
* **Modular Split:** Decoupled monolithic `script.js` into four focused modules—`state.js`, `ui.js`, `stage0.js`, and `stage1.js`—verified with zero console errors.
* **Workflow Guardrails:** Enforced strict separation so Stage 0 logic (`stage0.js`) remains untouched during ongoing Stage 1 Poughkeepsie expansions.

### Milestone 17: Stage 1 Primary Hydro-Drive & Kinetic Momentum (December 2026)
* **Hydro Activation & 2kJ Capacity:** Completing the 30-second `[ RETROFIT FLUME WHEEL ]` sequence brings the Primary Hydro-Drive online at `24 RPM` (`20%` momentum), expands `joulesMax` to `2,000` (`2kJ`), and emits the updated `\u26A1 [SYSTEM]` activation log.
* **0–120 RPM Simulation & HUD:** Added linear passive generation (`0` to `60 J/sec` across `0–120 RPM`), natural silt decay (`-1 RPM` every `2` seconds), HUD color thresholds (red `0–24%`, amber `25–74%`, cyan `75–100%`), footer momentum readout, and `[ CLEAR INTAKE GRATES ]` (`+6 RPM`, `1s` cooldown).

### Milestone 18: Flume Gate Controls & 100+ RPM Path Escalation (December 2026)
* **Gate Selector (`60 RPM` Unlock):** Added `#flume-gate-controls` (`[ RESTRICTED ]`, `[ NOMINAL ]`, `[ WIDE OPEN ]`, defaulting to `NOMINAL`) with a 3-column grid layout and active-state highlighting.
* **Gate Physics & Silt Chokes:** Implemented `RESTRICTED` (`30 RPM` floor, `-1 RPM / 4s` silt drag), `NOMINAL` (`60 RPM` floor, `-1 RPM / 2s` silt drag), and `WIDE OPEN` (`+2 RPM/s` climb with a `10%` per-tick silt choke chance causing `-2 RPM/sec` drop until cleared via `[ CLEAR INTAKE GRATES ]` or switching modes).
* **Escalation Alerts:** Added one-time `100+ RPM` AC and DC warning logs in `state.js` and reset all Stage 1 gate/escalation flags cleanly on Stage 1 launch.

### Milestone 19: Stage 1 Heavy Wire Loom (December 2026)
* **Unlock & 5-Second Build:** Added the `1,000J` Heavy Wire Loom unlock and `[ BUILD HEAVY WIRE LOOM ]` (`120` Joules + `50` Wiring, `5`-second build timer), initializing in `OFF` standby mode.
* **RPM-Scaled Production & Auto-Shutoff:** Implemented active `ON` operation (`-20 J/sec`, `+shaftRpm / 120` progress/s, `+1` Wiring per `2.0` progress up to the `100`-wire cap, and `-1 RPM/sec` DC path shaft drag), plus automatic shutoff to `OFF` with alert logs when `shaftRpm <= 0` or `joules < 20`.

### Milestone 19: Stage 1 Fork 2 Transmission & 4-Branch Core Technologies (December 2026)
* **200 Wiring Cap & Ithaca Gorge Decode (Pass 1):** Updated Heavy Wire Loom completion to immediately expand `wiringMax` to `200`. Implemented the Stage 1 Fork 2 unlock check (`flumeGateUnlocked`, `heavyLoomBuilt`, `joules >= 1500`, `wiring >= 150`) triggering a 30-second Morse decoding sequence (`\uD83D\uDCE1 \u25B6NEW SIGNAL INCOMING`) and variant-specific AC/DC choice cards (`100` Wiring cost) locking `gameState.meta.stage1_forkChoice` (`AC_1`, `AC_2`, `DC_1`, or `DC_2`).
* **4-Branch Repeatable Infrastructure (Pass 2):** Encapsulated `STAGE1_BRANCH_SPECS`, `startStage1BranchBuild()`, `tickStage1BranchTechs()`, `getStage1BranchPassiveJoules()`, and `getStage1DcLoomDrag()` inside `stage1.js` under `// === STAGE 1 FORK 2 BRANCH TECHS ===` while keeping `stage0.js` untouched:
  * `AC_1` (`[ ERECT INDUCTION COIL ARRAY ]`): `500J + 80W`, `10s` build, `+15 J/sec`, `+500 joulesMax`.
  * `AC_2` (`[ DEPLOY SUBMERGED BUOY NODE ]`): `400J + 75W`, `8s` build, `+8 J/sec`, `+250 joulesMax`.
  * `DC_1` (`[ ASSEMBLE ACCUMULATOR CELL ]`): `600J + 90W`, `10s` build, `+1,000 joulesMax`, and `-0.25 RPM/sec` DC loom drag reduction per unit (floored at `0 RPM/sec`).
  * `DC_2` (`[ SPLICE MUNICIPAL FEEDER TAP ]`): `450J + 70W`, `8s` build, `+750 joulesMax`, `+5 J/sec`.

### Milestone 20: Stage 1 Trust Raids, Stackable Countermeasures & Migration Test Flag (December 2026)
* **Encapsulated Raid & Debuff Engine (Pass 1):** Implemented `tickStage1TrustAttacks()`, `executeStage1TrustAttack()`, `getStage1EffectiveJoulesMax()`, `getStage1EffectivePassiveJoules()`, and `getStage1EffectiveLoomProgressPerTick()` inside `stage1.js` under `// === STAGE 1 TRUST ATTACKS & DEBUFFS ===`, keeping `state.js` and `ui.js` minimal and leaving `stage0.js` untouched.
  * Starts a `90`-second attack timer once `stage1_forkChoice` is set, applying randomized branch `log-warning` pools, a `10`-second passive generation pause (`#alert-banner` in `--ember-red`), immediate resource/RPM hits, and timed `20`-second debuffs (`J/sec`, loom rate, or effective `joulesMax`) that expire cleanly without mutating base building stats.
* **4-Branch Countermeasures & Stacking Scaling (Pass 2):** Added `STAGE1_DEFENSE_SPECS` and `tickStage1Defenses()` in `stage1.js` with `5`-second build timers, `0.35` button dimming while building or unaffordable, repeatable builds, randomized `log-unlock` defense pools, and stacking scaling:
  * `AC_1` (`[ BUILD SPARK-GAP GRID ]`, `500J + 100W`): `+20s` attack interval, `-5s` slowdown duration per unit, and stepped-down `J/sec` (`25%` -> `20%`...) and `wire/sec` (`10%` -> `7.5%`...) slowdown magnitudes.
  * `AC_2` (`[ INSTALL ACOUSTIC CHOKES ]`, `250J + 200W`): `+20s` attack interval per unit.
  * `DC_1` (`[ LAY BEDROCK SHIELD ]`, `250J + 200W`): `-10%` `maxJoules` penalty reduction per unit (`50%` down to `0%`).
  * `DC_2` (`[ WIRE PHASE-SHIFTER ]`, `500J + 200W`): `+20s` attack interval per unit.
* **Testing Milestone & UI Alignment:** Added `isStage1TestWinReady()` (`>= 2` branch structures and `>= 2` branch countermeasures) to reveal `[ PREPARE ITHACA MIGRATION ]` (`#stage1-migration-ready-card`) and fixed Fork 2 branch structure buttons in `ui.js` so they remain visible alongside the active countermeasure button.
---

## 5. TODO'S & FUTURE DESIGN EXPERIMENTS

### A. Future User Interface Concepts (Status: Planned / Active Implementation)
The following UI concepts improve player feedback and viewport navigation:
* **Dim button text for unavailable options:** Make button label text dim when that button cannot be used. For example, `FORGE COPPER WIRING` should be dim when the JOULE count is too low.
  * *Status:* Implemented in Milestone 3.
* **Message & Warning alerts:** When a new message (cyan notices) or warning (red notices) occurs and the player has scrolled down so the messages panel is not visible, display a banner at the top of the screen ("New notice available. Click here to read."). Clicking immediately scrolls up to display the message panel.
  * *Status:* Implemented in Milestone 5.
* **Acoustic Landscape (HTML5 Audio API):** Integrating raw, low-frequency synthetic synthesizer oscillators natively inside the JavaScript file:
  * Generate audio clicks every time the player starts a generator (sounds electro-mechanical).
  * Generate a high-to-low slide when a loom snaps under high tension (sounds like losing power).
  * Generate a low-to-high slide when an attack occurs (sounds like a warning siren).
* **Breakthrough Modals (Unlock Splash Screens):** Inserting simple visual text banners that display full-screen lore snapshots when Path A or Path B is initially signed, or when a major technology is unlocked or used for the first time.

### B. Future Gameplay Experiments & Pacing Dials
* **Build Timers:** When higher level technologies are built, a countdown timer ticks before they come online[cite: 8]. 
  * *Question to benchmark:* Should building additional technologies be blocked until the countdown timer expires (dimming build buttons)?[cite: 8] *(Began implementation in Milestone 7)*[cite: 8]
* **Meta-Improvements (General):** Mechanics allowing methods to reduce costs, increase limits, or lower requirement thresholds[cite: 8].
* **Regional Meta-Improvement Draft ("Pick 2 of 5" System):**
  * *Purpose & Strategy:* Serves as a testbed for meta-upgrades without creating nested "meta-meta" complexity or inflating storyline branch writing.
  * *Mechanic:* Each stage presents a pool of 5 distinct, thematic meta-improvements targeting different operational vectors (e.g., Manual Yield, Risk Mitigation, Passive Yield, Queue Speeds, Logistics Limits).
  * *The Lock-Out Gate:* The player may only select **2 options per stage**. Upon purchasing the second option, the remaining 3 unchosen choices lock out (`gameState.meta.stageSelections === 2`).
  * *Replayability Impact:* Allows players following the exact same narrative story path to experience vastly different operational builds across multiple playthroughs.
* **Schematic Assembly (Item Combination - Horizontal Growth):** Combining specific configurations of components and energy within the panel to generate new technologies[cite: 8]. Fixed recipes vs. open system allowing player creativity[cite: 8]?
* **Component Optimization (Item Upgrades - Vertical Growth):** Spending extra Joules or components to permanently improve output of existing technology (e.g., Level 1 AC Gen + 20 Wires ──► Level 2 AC Gen)[cite: 8].
* **Pacing Dial Options to Test:**
  1. *Fixed Cooldown (Dial A):* Standardized flat 5-second lockout for predictable pacing[cite: 8]. Ideal for Stage 0 Tutorial synchronization[cite: 8].
  2. *Instant Gratification (Dial B):* Eliminates cooldown limits entirely upon upgrade click; rewards strategic inventory hoarding and resource dumps[cite: 8].
  3. *Escalating High-Stakes Cooldown (Dial C):* Adds +5 seconds per successive upgrade level but scales output exponentially[cite: 8]. Introduces defensive vulnerabilities, forcing players to check for active corporate raid vectors before taking grid offline[cite: 8].
* **Wiring Rack Lockout Tuning:** Address situation where Path A can attempt to build Wire Storage Rack (requires 150J, but Path A starts limited to 100J)[cite: 8]. Ensure building AC Generators properly raises max Joules or lower storage rack cost[cite: 8].
* **Capacitor Discharge Lockout:** Prevent situation where `CAPACITOR DISCHARGE` is used prematurely and prevents accomplishing 1st goal (40 Wiring with a 20 Wiring storage limit)[cite: 8]. Options: raise limit, allow re-use, or lower goal requirement[cite: 8].
* **Pneumatic Loom Joule Usage (Power Switch):** If Pneumatic Loom is built before power generation, it creates an aggressive race against manual `CRANK DYNAMO`[cite: 8]. Loom requires a manual `OFF / ON` toggle switch -- added in Milestone 10.
  * Potential Vertical Growth -- Pneumatic loom starts with OFF and LOW (2J/sec drain 1Wire/10sec)  Upgrade with additional wires and/or Joules -- opens up MED, then HIGH

### C. Future Storyline Developments & Narrative Progression
To create an engaging game to play, there needs to be a well-told story:
* **Initial screen:** Start with absolute minimalism—a message window, a status display, and one button to press (`[ CRANK DYNAMO ]`). As the player clicks, the story unfolds step-by-step in the message window.
* **Simple story arc:**
  1. When enough power generators are built, the receiver kicks on and a message is received. It takes a few moments to decode.
  2. The player is given an option: Path A (accept AC and team with Poughkeepsie) or Path B (reject and pursue self-reliant DC).
  3. Both lead to Edison Trust attacks and unique path-specific defensive technologies.
  4. Each path has an endgame scenario once stage requirements are fulfilled.
* **Messages Panel Evolution:** Shift terminal log messages over time from debugging/system-style notices into rich, atmospheric narrative storytelling. (Recover and adapt historic text from Replit/React versions).
* **Goal Target Messages:** Trigger specific narrative cues in the terminal to prompt players on the exact requirements to achieve a goal (e.g., target defense counts, required J/sec generation rates, or storage limits).
* **4-Stage Story Progression Arc:**
  1. **Wardenclyffe:** Initial technology, first message & story path choice, first attacks & defenses, accomplish first goal, prepare to move.
  2. **Poughkeepsie:** Hydro generation technology explored, second message & story path choice, attacks and defenses, second goal, prepare to move.
  3. **Ithaca:** Storage & distribution technology explored, third message & story path choice, attacks & defenses, third goal, prepare to move.
  4. **Niagara Falls:** Endgame technology; accomplish final goal based on story path choices (yielding eight possible endings).
* **4-Stage Regional Arc:**
  1. **Wardenclyffe:** Reboot station, intercept Morse message, pick AC vs. DC branch, defend against Edison Trust raids, migrate.
  2. **Poughkeepsie:** Explore kinetic hydro-generation, navigate corporate espionage, expand regional grid ties.
  3. **Ithaca:** Master high-capacity energy storage, ground distribution networks, and advanced decryption.
  4. **Niagara Falls:** Construct the final regional monolith; resolve the narrative across 8 distinct branching endpoints based on historical tech choices.
 

 ### D. Architecture & Agent-Workflow Report: Wardenclyffe Field Station
 * Prepared for: Architect Agent (from Game Designer / Product Lead)
 * Scope: Current .js files (state.js, ui.js, stage1.js, and stage0.js for reference) and multi-agent implementation workflow.   
 1. Is Now a Good Time to Make Big Changes Moving Stage Code Out of state.js and ui.js?
  * Short answer: No—not as a big upfront overhaul. A large, sweeping move of Stage 0 and Stage 1 blocks out of state.js and ui.js into stage files right now carries high risk for low immediate payoff, especially while Stage 1 storylines and future expansion are still taking shape.
  * Why a Big Move Now Is Risky
    * High chance of agent drift during large moves: Moving big blocks across state.js, ui.js, stage1.js, and stage0.js at once requires tracking many moving parts across multiple files—exactly the kind of broad edit where an AI Programmer Agent can lose context, miss a reference, or invent wrong details.   
    * Active gameplay is still evolving: With four Stage 1 storylines ahead and Stage 2 (Ithaca) and Stage 3 (Niagara) still coming, early structural moves can end up redone or adjusted once the actual branch mechanics settle.
    * Your current landmark comments already help: The explicit section and block comments in the files act as search anchors for finding where to add or replace code without needing a massive file reshuffle first.   
* What Makes More Sense Instead
  * Keep state.js and ui.js from taking on new stage bloat going forward (putting new Stage 1 logic in Stage 1 code where practical rather than piling more into the shared hub files).   
  * Do only small, surgical extractions only when a specific spot becomes a clear bottleneck or when adding a new feature naturally benefits from isolating a self-contained helper.
2. How to Guide Programmer Agents to Implement Decisions & Keep Files Workable
* Because Programmer Agents work in focused threads with limited context and you apply their instructions using search landmarks and block replacements, the Architect's instructions should make every task narrow, concrete, and verifiable.   
* Practical Rules for Architect Handoffs to Programmer Agents
  * Assign one clear job per thread: Give a Programmer Agent a single feature, single bug fix, or single small extraction—never a multi-feature or multi-file overhaul in one thread.
  * Specify exact files and landmark boundaries: Tell the agent which file(s) a change belongs in, which existing comment/landmark to search for, and which files or sections are off-limits (for example, keeping unrelated stages untouched).   
  * Keep landmark comments consistent and unique: When adding a new block or helper, require a clear, unique comment header so you can easily find it in VS Code later and give future agents an exact anchor to search for.
  * Watch file growth by responsibility, not rigid line limits: Avoid letting state.js (shared data, limits, and main clock) and ui.js (shared screen shell, log, and top-level routing) absorb every storyline-specific rule. When a stage file grows heavy with multiple storylines, split by stage or branch rather than making giant all-purpose files.   
  * Avoid duplicating the same rule in two places: When the Architect asks for a rule (like a rate, cap, or reset), direct the Programmer Agent to keep that logic in one place rather than copying the same formula or reset list into multiple blocks.   
3. Anything Else to Consider?
  * A few extra workflow and codebase details are worth keeping on the Architect's radar as the eight total storylines across Stages 0–3 expand:   
    * Script load order matters in the browser: Whenever a new .js file or helper is introduced, it must be loaded in the right order in the HTML so shared state and helpers exist before stage code or UI rendering runs. The Architect should always call out load-order assumptions when proposing a new file.   
    * State shape vs. stage growth: gameState.meta currently holds a growing list of flat Stage 1 flags alongside general game flags. As Stage 1 branches and Stages 2 and 3 arrive, grouping new stage/branch flags cleanly (or keeping naming consistent and clearly commented) helps prevent name collisions and confusion across threads.   
    * Duplicate logic already in the codebase: There are a few spots where logic is split or repeated—such as Stage 1 structure resets appearing in more than one place, passive power math appearing in both simulation and display code, and two separate Stage 1 checks inside the UI renderer. The Architect doesn't need to fix all of these today, but should know they exist before asking a Programmer Agent to edit those areas.   
    * Fresh threads beat "salvaging" a drifting thread: If a Programmer Agent starts suggesting unfamiliar variables, contradicting earlier instructions, or proposing sweeping changes, it is usually faster to close that thread and start a fresh one with a tight, well-scoped prompt than to argue it back on track.


