<div align="center">

# EdgeSense

**Sense more. Transmit less.**

A wireless intelligence lab exploring low-power data centre monitoring with adaptive edge sensing.

[**Launch the interactive demo**](https://gakkomimem.github.io/edgesense/) · [Source register](DATA_SOURCES.md) · [Engineering model](engine.js)

**12 simulated racks · 30 candidate sensing policies · 250 numerical and invariant assertions**

</div>

![EdgeSense — interactive wireless intelligence lab](screenshots/initial.png)

## The engineering challenge

How can a battery-powered sensor network detect changing thermal conditions while minimizing wireless traffic and energy consumption? EdgeSense makes that trade-off interactive through deterministic, reproducible simulations informed by Nordic Semiconductor's published nRF54L15 specifications.

## Interactive lab

| Capability | Explore |
|---|---|
| Spatial monitoring | Inspect 12 racks, thermal conditions and wireless reporting events. |
| Fault scenarios | Compare normal operation, cooling degradation and hot-air ingress. |
| Adaptive sensing | Tune sampling intervals, alarm thresholds and reporting policies. |
| Policy optimization | Search 30 configurations under a selected detection-latency constraint. |
| Evidence and replay | Review modeled charge, event logs and CSV exports. |

![EdgeSense — scenario and policy experimentation](screenshots/changed.png)

## Architecture

```mermaid
flowchart LR
 A[Synthetic rack telemetry] --> B[Sampling and threshold policy]
 B --> C[Wireless event model]
 C --> D[Charge and latency calculations]
 D --> E[Interactive browser lab]
 D --> F[Policy optimizer]
```

`index.html` contains the complete dependency-free browser application. `engine.js` is the independently testable simulation reference. Open the HTML locally or serve the repository through GitHub Pages.

```bash
node tests/engine.test.cjs
```

The browser test is available in `tests/browser_check.py` (Python Playwright and Chromium required). The release passed 250 numerical and invariant assertions plus Chromium interaction checks covering scenario changes, rack selection, replay, reset, optimization, CSV export and the sources dialog. Layouts were checked at 320, 390, 1280 and 1440 pixels, with keyboard selection and reduced-motion checks. Full accessibility certification and physical hardware validation remain outstanding.

## Evidence and limitations

This independent portfolio prototype uses fictional rack telemetry and explicitly modeled event charges. Hardware current specifications come from public Nordic documentation; sensor timings, board currents and battery assumptions are illustrative. No physical RF links, live devices, trained ML, nRF Cloud connection or measured energy savings are claimed. The project is not affiliated with or endorsed by Nordic Semiconductor.

- [Data sources and model assumptions](DATA_SOURCES.md)
## Next step: hardware validation

Implement the sensing policy on an nRF54L15 development kit using Zephyr and nRF Connect SDK, connect a physical temperature sensor, and validate the BLE reporting path. Compare measured current traces using [Power Profiler Kit II](https://docs.nordicsemi.com/r/bundle/ug_ppk2/page/ug/ppk/ppk_user_guide_intro.html) against the model, including packet delivery, alarm latency and battery overhead. The optimization is a deterministic search over the simulated scenarios, not a trained AI model.

This project was developed with AI assistance.

