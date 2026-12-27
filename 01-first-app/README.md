# Next.js 16 for Beginners: Your First App — code

Code for the video "Next.js 16 for Beginners: Your First App". We build a small app called Event Desk.

The video starts from an empty folder with `npx create-next-app@latest event-desk`, so there is no `start/` folder. Each folder below is a complete project: the code at the end of that part of the video.

| Folder | What it is |
|---|---|
| `part-01-create-and-run/` | The code at the end of "Create and run the app" |
| `part-02-a-second-page/` | The code at the end of "A second page" |
| `part-03-show-a-list/` | The code at the end of "Show a list" |
| `part-04-link-the-pages/` | The code at the end of "Link the pages" |
| `part-05-header-on-every-page/` | The code at the end of "A header on every page" |
| `part-06-event-data-file/` | The code at the end of "Event data in its own file" |
| `part-07-card-component/` | The code at the end of "A card component" |
| `part-08-style-the-cards/` | The code at the end of "Style the cards" |
| `part-09-where-code-runs/` | The code at the end of "Where code runs" (same code as part 8; the test `console.log` is removed) |
| `part-10-save-button/` | The code at the end of "A Save button" |
| `part-11-build-for-visitors/` | The finished code, at the end of "Build for real visitors" |

## How to run

1. Open one folder (for example `part-01-create-and-run/`) in your code editor.
2. Open a terminal in that folder.
3. Run `npm install`, then `npm run dev`.
4. Open the address that the terminal shows (usually http://localhost:3000).

You need Node.js 20.9 or newer. The video uses Next.js 16.5.2.

In the last part you can also run `npm run check` (lint, then a production build), and `npm run build` then `npm run start` to serve the production build.
