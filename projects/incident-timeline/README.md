# Incident Timeline Generator

A zero-dependency browser utility for incident response and root-cause analysis (RCA). Paste unordered, multi-service raw logs and automatically generate a chronologically sorted visual timeline with severity classification and inter-event latency deltas.

## Features

- **Multi-format Timestamp Extraction:** Detects ISO-8601 (`2026-03-15T14:32:09Z`), bracketed timestamps, standard UTC logs, syslog (`Mar 15 14:32:09`), Apache/Nginx timestamps, and bare `HH:MM:SS` formats.
- **Out-of-Order Log Reconstruction:** Automatically sorts log entries from different microservices into true chronological order.
- **Severity Classification:** Highlights `ERROR` / `FATAL`, `WARN`, `INFO`, and `DEBUG` events with color-coded timeline markers.
- **Latency Spike Detection:** Computes time elapsed (`+ms`, `+s`, `+m`) between consecutive events and flags gaps over `30s` (`⚠`) to highlight timeouts, stalls, or cascading failures.
- **Client-Side Privacy:** Runs 100% locally in the browser with zero network requests.

## Usage

Open `index.html` directly in any modern browser or test the interactive demo at [ceciliadg.dev/portfolio.html](https://ceciliadg.dev/portfolio.html).
