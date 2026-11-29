# Product and design rationale

Role: Summer Makers 2027, Marketing and Developer Experience (job description supplied by applicant). Two relevant candidates: low-power wireless data centre telemetry vs generic IoT device provisioning. Chosen telemetry because it demonstrates wireless communication, low-power firmware logic and the applicant's interest in energy/AI infrastructure. Decision: choose a sampling / reporting policy under a latency constraint. Value hypothesis: reduce radio traffic and node energy while maintaining specified detection latency in a controlled test; no business ROI or operational performance claimed.

## Art direction

Compared an airy Nordic-cyan developer workbench against a dark spatial lab. Chosen dark spatial lab for immediate thermal contrast and technical focus, inspired by the teal/cyan palette in the supplied Nordic career portal rather than copied brand assets. Distinct from earlier table-heavy evidence workspaces: isometric scene, cyan telemetry path, orange alarm geometry, time playback, compact source dialog, typography led by a large concise headline. No official logos. Prior screenshots were not directly accessible here, so cross-product visual comparison remains unverified. Mobile layout uses single-column flow and native rack selector; reduced motion disables transitions. Controls act on one deterministic state. Reset restores the meaningful initial fault scene at 26 min. 

## Scope decisions

12 racks, one-hour deterministic thermal traces, illustrative alarm limits and radio timing; hardware-informed but no physical devices. nRF54L15 and proposed BLE-to-gateway architecture. No trained AI model: deterministic detection and exhaustive optimizer are more transparent for this initial proof of concept. Hardware follow-up would implement Zephyr firmware, profile with PPK2, test RF performance and collect actual validation data.
