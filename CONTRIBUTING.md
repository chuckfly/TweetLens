# Contributing to TweetLens

Thanks for helping improve TweetLens.

## Before you open a pull request

1. Fork the repository or create a feature branch from `main`.
2. Install dependencies with `npm install`.
3. Build the extension with `npm run build`.
4. Load the generated `dist/` folder in Chrome and verify the affected flow.

## What to include

- A clear description of the change and why it is needed
- Reproduction or verification steps for bug fixes
- Updated public docs when behavior or setup changes

## What not to commit

- API keys, cookies, tokens, or personal accounts
- Browser export data or local cache files
- Internal development notes, release playbooks, handover docs, or test checklists

Internal process material should stay in a private location such as `docs/internal/`, `archive/internal/`, or a separate private repository. These paths are intentionally ignored by git in the public project.

## Issue reports

When reporting bugs, include:

- browser version
- extension version
- the page or tweet context
- sanitized screenshots or console errors

Please remove secrets and personal data before posting.
