# Source register

Retrieved 29 Nov 2026. Nordic references are product-level published specifications, not measurements from EdgeSense.

| ID | Classification | Source / scope | Values and use |
|---|---|---|---|
| N1 | Published company hardware spec | [Nordic nRF54L15](https://www.nordicsemi.com/Products/nRF54L15) / product features, undated page | TX 4.8 mA at 0 dBm, RX 3.4 mA, sleep range 0.7–2.9 µA, 3 V. Core charge model uses TX, RX and assumed 1.5 µA sleep. |
| N2 | Published company documentation | [PPK2 user guide](https://docs.nordicsemi.com/r/bundle/ug_ppk2/page/ug/ppk/ppk_user_guide_intro.html) | Proposed hardware validation; no measured data. |
| N3 | Published company example | [DIY BLE Mesh to nRF Cloud cellular gateway](https://devzone.nordicsemi.com/nordic/nordic-blog/b/blog/posts/diy-gateway-bluetooth-mesh-to-nrf-cloud-via-cellular-bridge-demo) | Architecture inspiration (nRF54L15 + nRF9151 DK); implementation not claimed. |
| S1 | Sector context | [IEA, Key Questions on Energy and AI](https://www.iea.org/reports/key-questions-on-energy-and-ai) (2026) | Context only; no sector figure drives the model. |
| A1 | Scenario assumptions | `engine.js`, synthetic fictional facility | All temperature traces, thresholds, event times, radio event duration, sensor/processor currents and timings, extra board idle, 80% usable battery, battery size, ideal delivery. |
| D1 | Derived modeled results | `engine.js` using N1 and A1 | Charge (mAh) = current (mA) × time (s) / 3600; mean µA/node = fleet one-hour charge / 12 × 1000; battery projection repeats scenario indefinitely. Detection lag from first 5-second truth crossing. |

No real rack telemetry, Nordic internal data, packet-level RF trace, real sensor measurement or building energy savings available. Source URLs are linked for verification; numeric product specifications are paraphrased. No proprietary datasets redistributed. The radio/CPU/sensor contributions are additive estimates, not a device-level physical model; real firmware timing, radio retransmissions, regulator losses and battery behavior must be measured. Alarm limits are illustrative, not ASHRAE or safety standards.
