# Interview demonstration

**30-second pitch:** I wanted to explore how Nordic's low-power wireless technology could support a real infrastructure problem. EdgeSense is a simulation of a data centre where sensor nodes adapt reporting frequency to changing thermal conditions. The goal is to find a useful balance between battery consumption and alarm latency. It uses published nRF54L15 radio specifications and explicitly modeled event durations. The next step is to move the policy onto a development kit and compare it with PPK2 measurements.

## 60–90-second rehearsal target (timing unmeasured)

1. Open index.html. Initial 26-minute cooling-fault replay: B03 at 31.5°C, two active alarms. Explain synthetic telemetry.
2. Switch Fixed / Adaptive edge. Show B03 alarm lag 5s vs 20s. The counters compare both runs; selecting a mode changes the node and its radio log.
3. Scroll to power experiment. Full 60 min: 8640 vs 1156 packets and 17.94 vs 9.73 µA per node. State that this is modeled, not measured.
4. Choose 20s delay budget and Find best policy: optimizer applies 15s idle sensing / 180s heartbeat, 2/2 required alarms and 20s worst delay, ~47% less modeled charge than fixed.
5. Open Model & sources to explain the calculation. Reset for a repeat. Optional: choose door scenario, inspect A01 or export CSV.

## Likely Q&A

- Why a data centre? Growing energy and compute infrastructure makes distributed sensing a meaningful context; sensor charge is not whole-facility energy.
- Why nRF54L15? Published low-power specs, Bluetooth LE support and Nordic development ecosystem; the prototype lets a developer test the design trade-off before hardware implementation.
- Is this AI? Not a trained ML model. Detection uses two consecutive threshold samples plus hysteresis; the optimizer is exhaustive deterministic search. AI-assisted development is a workflow, not a fabricated runtime feature.
- How reliable are the numbers? Deterministic, reproducible, hardware-informed model with assumed event durations. Real sensors, radio losses and power overhead must be validated. The optimization only guarantees the selected simulated trace and fixed-detected alarms.
- What next? Zephyr/nRF Connect SDK implementation on an nRF54L15 DK, physical sensor, BLE transport and gateway, PPK2 current trace, delivery and latency checks; then consider a trained edge anomaly model.

Be explicit that this portfolio prototype was built with AI assistance; explain and inspect the simulation yourself before presenting it. If the online site is unavailable, open the standalone HTML locally.
