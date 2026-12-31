# Workspace Guidelines

## Git Branching Policy (Windows)
- When operating on a **Windows device**, always work on, commit to, and push to the **`artur`** branch (`origin/artur`).
- **Never commit or push directly to `main`** from a Windows device. Changes pushed to `artur` will be reviewed and cleanly merged into `main` separately.
- Before making changes on Windows, confirm the active branch is `artur` (`git branch --show-current`). If it is not, switch to `artur` first (and sync with `origin/main` when starting new work).

## Language Conventions
- Communicate with the user in the language they use (including **Polish** when prompted in Polish).
- Keep all visible website copy in **Polish** (`src/data/trip.ts` and UI components).
- Keep repository documentation, code comments, and commit messages in **English**.

## Windows Command Notes
- If Windows PowerShell script execution policy blocks `npm` (`npm.ps1`), invoke `npm.cmd` directly (e.g., `npm.cmd run dev`, `npm.cmd run build`).
