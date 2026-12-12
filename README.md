# Call Sheet

Plan a film shoot in one place. Set the crew’s general call time, give each actor a reporting time, and schedule scenes in shooting order. No sign-in required.

[Open the live app](https://call-sheet-sigma.vercel.app/)

## Try it

Open a sample sheet to see the schedule, or choose **New call sheet** to start from scratch.

1. Enter the shoot date, location, and general call time.
2. Add each scene’s number, short description, and shoot time. Scene numbers can include letters, such as `3A`.
3. Select actors from the cast directory or add them in the editor. Set each actor’s character and call time.
4. Save the sheet and check the preview. Export a PDF to send to the crew.

The dashboard lists shoot days by date, then by general call time. Each sheet lists cast by call time and scenes by shoot time in separate sections. On smaller screens, tapping a sheet opens a dedicated view.

For a similar shoot day, duplicate an existing sheet and edit the copy.

## Run locally

Use Node.js 22.12+ and npm.

```sh
git clone https://github.com/godlykmathews/callsheet.git
cd callsheet
npm install
npm run dev
```

Open the local URL printed by Vite. Creating, editing, and exporting sheets work without an API key.

## Optional AI Helper

The AI Helper turns plain-text production notes into an editable draft. To try it locally, create `.env.local` in the project root.

```dotenv
OPENAI_API_KEY=your_openai_api_key
```

Keep this file out of Git. Run `npx vercel dev` from the project root to serve both the frontend and the API. For a Vercel deployment, set `OPENAI_API_KEY` in the project’s environment variables and redeploy.

Open **AI Helper**, paste these notes, and select **Generate**.

```text
17 January 2027 at Canal House, Kottayam
General call at 6:30 AM

Scene 3A at 9:30 AM — Ravi packs his bag.
Scene 8 at 7:15 AM — Leela finds the letter.

Maya Nair as Leela, call at 5:45 AM
Arun Das as Ravi, call at 6:00 AM
```

Check the draft before saving. Scene 8 should appear before scene 3A in the saved preview because it shoots earlier.

## How it works

- React, TypeScript, Vite, and Tailwind CSS power the interface. React Router handles navigation.
- `src/utils/time.ts` contains the sorting logic. jsPDF and AutoTable generate the PDF in the browser.
- `api/generate.ts` sends the pasted notes to OpenAI. `src/utils/ai.ts` validates the response with Zod and matches actors against the local cast directory.

## Storage and sharing

Call sheets and cast entries live in the current browser’s `localStorage`. Clearing site data removes your edits. A sheet’s URL only identifies a local record, so opening it on another device won’t transfer your schedule. Send the PDF to share a copy.

## Development

Run `npm run lint` for Oxlint, `npm run build` to type-check and build, and `npm run preview` to preview the production frontend.

I used ChatGPT to explore layouts, draft React components, and troubleshoot the AI integration. I kept accounts and cloud sync out of the prototype. Next, I’d add automated tests for schedule ordering and a read-only link crews can open on their phones.