# Password Strength Checker

Client-side password security analyzer that estimates entropy, identifies common structural weaknesses, and models resistance against different attack scenarios.

## Architecture: Why Raw Entropy != Password Strength

Naive charset math ($L \cdot \log_2(R)$) assumes every character is drawn uniformly at random, which overestimates predictable human passwords such as `Password123!` or `Summer2026!`. This analyzer separates evaluation into four explicit dimensions:

1. **Estimated Entropy:** Displays both raw charset entropy and pattern-adjusted effective entropy.
2. **Pattern Analysis:** Detects adjacent keyboard walks (`qwerty`, `123456`), cyclic repetitions (`aaa`, `abcabc`), and predictable year/sequence suffixes (`2026!`, `123!`).
3. **Dictionary Risk:** Normalizes common leetspeak substitutions (`@`->`a`, `0`->`o`, `1`/`!`->`i`, `3`->`e`, `$`->`s`) to catch dictionary base words combined with affixes.
4. **Overall Assessment & Theoretical Brute-Force Estimates:** Models theoretical search time under explicit rate assumptions (`1K/s` throttled online, `10K/s` slow KDF/bcrypt, `1B/s` single GPU fast hash, `100B/s` unsalted fast-hash GPU array).

## Privacy & Security Guarantees

- **Zero Exfiltration:** Passwords never leave the browser: no `fetch()`, no storage (`localStorage`/`sessionStorage`), no `console.log`, no URL parameters, and no third-party analytics scripts.
- **XSS & DoS Safe:** Capped at `256` characters and rendered strictly via `textContent`.
