---
name: widget
description: Create, update or troubleshoot Stalemate Today for iPhone in Claude.
---

# Stalemate Today

Call the connected Stalemate tool `get_stalemate_skill` with `{"name":"widget"}` on each request. Use only the current response’s instructions for this workflow. If access fails, the name differs, or the version or instructions are missing, stop and report the problem. Never use a cached guide.

Finish onboarding questions first. For a standalone request, skip unrelated setup. Use a private Claude chat and confirm the account. Anyone with the private read-only link can see open titles, dates, deadlines and daily totals without signing in, even after OAuth disconnects. Explain this and get consent before requesting a link, reusing informed consent from setup. Never request a link for previews or tests.

Require both `widget.js` and `widget.json` from this response. Stop if either is missing or the host disallows private links. Make only the live guide’s prescribed changes to the private copy. Never share or log the link or personalized files. Publish only after Claude’s checker passes and report only confirmed progress.
