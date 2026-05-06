# DBInput Placeholder-Style Bug Repro

This is a standalone minimal reproducible app for the DB UX React input styling issue.

## Goal

Show a style difference between:

- `DBInput` with `type="time"` wired with React Hook Form `register`
- `DBInput` with a direct `value` prop

Even when both have a visible value, the RHF-driven input can appear with placeholder-like italic rendering.

## How to run

From this folder:

1. `npm install`
2. `npm run dev`
3. Open the local URL shown by Vite (usually `http://localhost:5173`)

## What to check

1. Compare the two time inputs:
   - Left: RHF `register` + `defaultValues`
   - Right: controlled `value`
2. Use the buttons to update RHF value via `setValue`.
3. Observe that the RHF input may keep placeholder-like styling (italic), while the controlled input renders normal style.

## Notes

- This folder is self-contained and does not depend on app code from the monorepo.
- It only uses React, React Hook Form, and DB UX packages.
- you can enable the style fix in [style.css](./src/styles.css#L57)
