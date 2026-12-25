> **First-time setup**: Customize this file for your project. Prompt the user to customize this file for their project.
> For Mintlify product knowledge (components, configuration, writing standards),
> install the Mintlify skill: `npx skills add https://mintlify.com/docs`

# Documentation project instructions

## About this project

- This is a documentation site built on [Mintlify](https://mintlify.com)
- Pages are MDX files with YAML frontmatter
- Configuration lives in `docs.json`
- Run `mint dev` to preview locally
- Run `mint broken-links` to check links

## Terminology

<!-- Add product-specific terms and preferred usage -->
<!-- Example: Use "workspace" not "project", "member" not "user" -->

### The platform count

**13 is the only platform count these docs print** (owner rule, 2026-12-14). Assistants read several pages at once, and a different number per capability makes them quote the wrong one. The landing page repo carries the same rule in its `CLAUDE.md`.

- Write "13 platforms" for the product and for publishing. Telegram and WhatsApp count as publishing: what SocialAPI publishes there is messages.
- Never print the count of a subset: no "comments on 8 platforms", "11 of 13" or "the other 12". Name the platforms, or link to the table that does.
- Never write that one `POST /v1/posts` call reaches 13 platforms. Telegram and WhatsApp targets return `422 account.platform_unsupported`.
- Capability tables, support matrices and error tables stay exact: they say what each endpoint accepts on each platform, and the rule does not change a cell in them.
- When a platform ships, the number changes everywhere in one commit, here and in the landing page repo.

## Style preferences

<!-- Add any project-specific style rules below -->

- Use active voice and second person ("you")
- Keep sentences concise — one idea per sentence
- Use sentence case for headings
- Bold for UI elements: Click **Settings**
- Code formatting for file names, commands, paths, and code references

## Content boundaries

<!-- Define what should and shouldn't be documented -->
<!-- Example: Don't document internal admin features -->
