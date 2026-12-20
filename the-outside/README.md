# The Outside: Project Liminal
An original browser-based technological cosmic horror RPG. Play as an independent network runner infiltrating Vesper Dynamics and confronting an alien rogue AI beyond the Partition. The machine intelligences are the horror; no supernatural monster is hiding behind them.

## Play
Open `index.html` in a modern browser. No server, API key, account or package installation is required.
- Click response options or use number keys.
- Type `help` in the simulated terminal to see available commands.
- Use deck programs to manage RAM, trace and stability.
- Progress autosaves in localStorage. Restart to reach another ending.

## Hosting on GitHub Pages
Create a new repository and upload the contents of the `dist` directory to the repository root (or use a `docs` folder). In repository Settings → Pages, choose Deploy from a branch and select the branch and folder containing index.html. The game uses relative paths, so it works at a project URL.

## Development
- `index.html`: game interface
- `style.css`: responsive art direction and interface layout
- `engine.js`: story data, character mechanics, choices, and endings
- `app.js`: rendering, terminal commands and saved state
- `assets/`: original generated character and environment art
- `tests/engine.test.cjs`: game logic tests

Run tests with `node tests/engine.test.cjs`. No npm packages are required.

This is an original game inspired by the cyberpunk genre and cosmic horror, not an official Cyberpunk 2077 or Call of Cthulhu product. It contains an original setting, corporation, characters, plot, code, artwork and rules. All network operations are simulated fictional game mechanics.

## Alpha 0.2.0
- Main menu and four original selectable runner portraits.
- Three independent local autosave slots; manual copies preserve checkpoints.
- JSON export/import with schema validation and automatic migration of version 0.1's local save.
- Feedback drafts and GitHub issue links.
- Saved state is local to the browser, not synchronized to a server. Back up your progress from the Saves menu before clearing browser storage.

Run both test suites with `node tests/engine.test.cjs && node tests/saves.test.cjs`.

## Alpha 0.3.0 — Chrome & Concrete
- Meridian Lower Ward chrome bazaar, Slag Circuit street crew, and Rook's black-market cyberware clinic.
- Corporate plaza reconnaissance, Black ICE netrunning, an illegal neural accelerator, low-trace contact routes and street cred.
- Optional cyberware debt registry side contract: help indebted street residents or sell the data to a broker.
- Original city, clinic, tower and NET environment illustrations.
- Maintains version 1 save compatibility; older saves receive a default street-cred score.

## Alpha 0.4.0 — The Long Descent
- Five connected contracts: two grounded cyberpunk opening jobs, Project Liminal, and two escalating investigations of the Partition.
- Choose whether to continue after a surviving contract. Credits, equipment, street cred, past decisions and exposure persist; downtime restores RAM, resets trace, and partially restores neural integrity and stability.
- Early contracts conceal the horror meters; late contracts reveal unauthorized packets, digital apparitions, impossible geometry, and autonomous rogue intelligences inspired by literary cosmic horror.
- Multiple campaign endings, including containment, compromise, retreat, and irreversible identity dissolution. Terminal failures end the campaign.
- Version 0.3 saves resume in **Mission 3**; new games begin in Mission 1. Previous local save slots and JSON backups remain compatible.
- Four original environment/apparition illustrations.
- Full five-mission campaign tested, including a legacy ending that advances into the new missions.
