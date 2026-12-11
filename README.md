# Rock · Paper · Scissors — C Programming Project

Live site: **https://kaushik182008.github.io/**

This is the web demonstration for the C Programming project **Rock Paper Scissors Game** (Project No. 12). It is built with React and TypeScript, and it includes a dedicated C project page with the complete C program, algorithm, flowchart, sample runs and conclusion.

## Pages

| Page | URL | What it contains |
|------|-----|------------------|
| Game | `/` | Playable Rock Paper Scissors demo (Classic and Lizard · Spock, best of 3/5/7, Lucky and Mind reader opponents, history, stats and badges) |
| C project | `/c-project/` | The actual C project: problem statement, algorithm, flowchart, full `rps_game.c` source, sample input/output, result and conclusion |

> The website is only the visual demonstration. The graded C program is `rps_game.c` and is shown in full on the C project page.

## Files

```
.
├── index.html                  # Game page
├── c-project/
│   └── index.html              # C project documentation page
├── assets/
│   ├── styles-*.css            # App styles
│   ├── *.js                    # App bundles
│   └── c-flowchart-*.svg       # Flowchart used on the C project page
├── favicon.ico
└── rps_game.c                  # Complete C source code (gcc rps_game.c -o rps_game)
```

## The C program

Compile and run on any system with a C compiler:

```bash
gcc rps_game.c -o rps_game
./rps_game        # Windows: rps_game.exe
```

The program uses structures, arrays, loops, conditionals, functions, string handling and file handling (`rps_records.txt`) and follows the menu described on the C project page.

## Run the website locally

The site is fully static. Serve the folder over HTTP:

```bash
python -m http.server 8000
```

Then open <http://localhost:8000/>.

## Note about the leaderboard

The site is hosted as a static GitHub Pages site. The two original server calls (leaderboard fetch and score submission) are answered locally by a small stub in the page. All gameplay, scores, history and badges are stored in the browser’s `localStorage` and work normally.

## Credits

- Original Lovable prototype: `rock-paper-rivals-board.lovable.app`
- C project: Rock Paper Scissors Game, Project No. 12
