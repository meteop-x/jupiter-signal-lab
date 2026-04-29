# Repository Publish Checklist

Do not publish until user gives specific confirmation.

## Pre-Publish

- Confirm `npm test` passes.
- Confirm `npm run validate` passes.
- Confirm no `.env` file is committed.
- Confirm no API key appears in files.
- Confirm examples contain only public API responses and no secrets.
- Confirm `DX-REPORT.md` has live keyed evidence if `JUPITER_API_KEY` has been provided.
- Confirm `COLOSSEUM_PROFILE.md` has final profile text.

## Suggested GitHub Metadata

Repository name:

`jupiter-signal-lab`

Description:

`Read-only Jupiter API signal board for AI-agent research workflows.`

Topics:

`jupiter`, `solana`, `defi`, `tokens`, `price-api`, `ai-agent`, `cli`

Visibility:

Public only after explicit confirmation.

## Suggested First Commit Message

`Add Jupiter Signal Lab`

## After Publish

- Copy GitHub repo URL into `submissions/jupiter-not-your-regular-bounty/SUBMISSION_ANSWERS.md`.
- Copy public `DX-REPORT.md` URL into the same file.
- Add Colosseum profile URL.
- Re-run final local test before Superteam submit.
