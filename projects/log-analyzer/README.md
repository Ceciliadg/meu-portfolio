# Security Log Analyzer

A lightweight client-side SIEM/triage tool that inspects raw authentication and firewall logs (`auth.log`, `syslog`, SSH logs, UFW/iptables) to flag suspicious security patterns with severity scoring and highlighted log evidence.

## Detection Rules

1. **Brute Force Attack (`HIGH`):** Correlates failed login attempts by source IP within a sliding 120-second window (5+ rapid failures or 10+ total failures).
2. **Port Scan Reconnaissance (`HIGH`):** Tracks blocked firewall packets (`UFW BLOCK` / `IPTABLES`) per source IP and triggers when 5+ distinct destination ports are probed.
3. **Privilege Escalation (`HIGH`):** Detects `sudo` and `su` command executions immediately following session access.
4. **Concurrent Multi-IP Login (`HIGH` / `MEDIUM`):** Flags identical user accounts authenticating from multiple source IPs within 5 minutes (session hijacking / credential compromise indicator).
5. **Off-Hours Access (`MEDIUM`):** Identifies successful logins outside standard operating hours (`22:00` to `06:00`).
6. **Username Enumeration (`MEDIUM`):** Detects authentication attempts targeting non-existent system accounts (`Invalid user`).

## Usage

Open `index.html` directly in any browser or explore the interactive demo at [ceciliadg.dev/portfolio.html](https://ceciliadg.dev/portfolio.html).
