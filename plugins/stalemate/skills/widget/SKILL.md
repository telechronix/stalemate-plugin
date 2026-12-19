---
name: widget
description: Create, update or troubleshoot Stalemate Today for iPhone in Claude.
---

# Stalemate Today

Call the connected Stalemate tool `get_stalemate_skill` with `{"name":"widget"}` on each request. Use only the current response’s instructions for this workflow. If access fails, the name differs, or the version or instructions are missing, stop and report the problem. Never use a cached guide.

During onboarding, finish setup questions and get consent first. For a standalone widget request, skip unrelated setup. Require both widget.js and widget.json from this response. If either is missing, stop. Match connector.name to the exact authorized display name, including capitalization. Keep only read-only list_commitments access. Never regenerate the design or add hosts. Publish only after Claude’s checker passes and report only confirmed progress.
