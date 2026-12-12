# amiphished v1.0

A small, browser-only phishing email checker built with HTML, CSS, and vanilla JavaScript. It looks for a handful of common warning signs and explains which rules matched.

## Project files

- `index.html` — page structure and content.
- `style.css` — responsive dark interface, score ring, and visual states.
- `detector.js` — independent heuristic rules and score calculation.
- `script.js` — input validation, sample loading, button behavior, and result rendering.

## Run it

Open `index.html` in a modern browser. No server, build step, install, or account is needed. The analysis itself happens in the page and does not send or save the email content. The site has no external resource dependencies.

## How the score works

Each of the five indicator categories can add points only once:

| Indicator | Points |
| --- | ---: |
| Urgency or pressure | 20 |
| Password or sensitive information request | 25 |
| Unencrypted HTTP link | 20 |
| Threatening language | 25 |
| Generic greeting | 10 |

The total is capped at 100. Scores of 0–29 are **Low Risk**, 30–59 are **Suspicious**, and 60–100 are **High Risk**. The rules are simple text pattern checks. They are heuristic, can miss real attacks or flag harmless messages, and do not guarantee email safety. A low score should not be treated as proof that a message or link is safe. Detected URLs are never opened.

## Try the built-in examples

Use the three sample buttons to load and analyze a legitimate message, a suspicious account notice, and a phishing-style alert. Expected scores are 0 (**Low Risk**), 35 (**Suspicious**; a generic greeting plus a password request), and 100 (**High Risk**) respectively.
