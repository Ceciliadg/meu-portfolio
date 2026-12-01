# Password Strength Checker

A 100% client-side password security analyzer that evaluates charset entropy ($E = L \cdot \log_2(R)$), detects structural weaknesses (breached dictionary passwords, keyboard walks, and repeating sequences), and estimates brute-force time-to-crack across 4 threat models.

## Key Capabilities

- **Real-Time Entropy Estimation:** Computes bit-entropy dynamically across lowercase (`26`), uppercase (`26`), numeric (`10`), and symbol (`32`) character pools.
- **Pattern & Dictionary Vulnerability Detection:** Penalizes known breached passwords, adjacent keyboard walks (`qwerty`, `asdfgh`, `1234567890`), and cyclic character repetitions (`aaa`, `abcabc`).
- **Multi-Scenario Crack-Time Modeling:** Estimates expected brute-force duration ($\frac{2^E}{2 \cdot \text{guesses/sec}}$) from throttled online attacks (`1K/s`) up to nation-state GPU clusters (`100B/s`).
- **Zero-Trust Privacy:** Executes entirely in browser memory with zero network calls.

## Usage

Open `index.html` directly in any browser or test the interactive sandbox at [ceciliadg.dev/portfolio.html](https://ceciliadg.dev/portfolio.html).
