# Number Guessing Game

A browser-based 1–100 Number Guessing Game built with HTML, CSS, and vanilla JavaScript featuring a 10-attempt budget, high/low guidance, guess history tracking, and instant replay.

**Live Demo:** [https://rishav-raj-genx.github.io/Game-of-Guessing-The-Number/](https://rishav-raj-genx.github.io/Game-of-Guessing-The-Number/)

## Features

- **1–100 Secret Target:** Generates a random whole target number between `1` and `100` each round.
- **10-Attempt Tracker & Guess History:** Displays remaining guesses (`10` -> `0`) and previous guesses live after every submission.
- **Input Validation & Inline Hints:** Rejects invalid or out-of-range numbers inline without `alert()` popups, and displays `Too Low`, `Too High`, win, or `Game Over` states.
- **Keyboard & Replay Support:** Submit guesses with `Enter` or button click and restart cleanly via `Play Again`.

## Tech Stack

- HTML5 & CSS3 (frosted card UI with subtle backdrop image)
- Vanilla JavaScript (`ES6+`, DOM `.textContent`)

## Project Structure

```text
Game-of-Guessing-The-Number/
├── index.html   # Game card, accessible form, attempt/history cards, and styles
├── guess.js     # Game state machine, range validation, and replay handler
├── zoro.jpg     # Subtle backdrop image
└── LICENSE      # MIT License
```

## Running Locally

No build step is required. Serve the repository directory over HTTP:

```bash
python3 -m http.server 8080
```

Open `http://localhost:8080` in your browser.

## Limitations

- Game state resets per round/reload with no persistent win-streak or best-score storage.
- No automated test suite is configured.

## License

Licensed under the [MIT License](LICENSE).
