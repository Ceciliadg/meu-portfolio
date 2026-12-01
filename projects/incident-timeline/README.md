# Incident Timeline Generator

A zero-dependency browser utility for incident response and root-cause analysis (RCA). Paste unordered, multi-service raw logs and automatically generate a chronologically sorted visual timeline with severity classification and inter-event latency deltas.

## Features & Security Controls

- **Multi-format Timestamp Extraction:** Detects ISO-8601 (`2026-03-15T14:32:09Z`), bracketed timestamps, standard UTC logs, syslog (`Mar 15 14:32:09`), Apache/Nginx timestamps, and bare `HH:MM:SS` formats.
- **Out-of-Order Log Reconstruction:** Automatically sorts log entries from different microservices into true chronological order.
- **Latency Spike Detection:** Computes time elapsed (`+ms`, `+s`, `+m`) between consecutive events and flags gaps over `30s` (`⚠`).
- **DOM-XSS Safe by Construction:** Renders all untrusted log payloads exclusively through `document.createElement()` and `element.textContent` (zero `innerHTML` string interpolation).
- **Resource Exhaustion Guardrails:** Enforces strict bounds (`5 MB` max payload, `50,000` max lines, `4,096` chars/line cap) prior to regex evaluation and $O(n \log n)$ sorting.
- **Client-Side Privacy:** Runs 100% locally in the browser with zero network requests.

## Usage

Open `index.html` directly in any modern browser or test the interactive demo at [ceciliadg.dev/portfolio.html](https://ceciliadg.dev/portfolio.html).
