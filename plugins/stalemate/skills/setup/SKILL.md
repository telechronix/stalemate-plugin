---
name: setup
description: Start Stalemate setup, test access, choose reminders and optionally create the iPhone widget.
---

# Set up Stalemate

Call the connected Stalemate tool `get_stalemate_skill` with `{"name":"setup"}` on each request. Use only the current response’s instructions for this workflow. If access fails, the name differs, or the version or instructions are missing, stop and report the problem. Never use a cached guide.

Keep answers across sign-in. Confirm before scheduling. Finish the reminder questions or skip them before offering the iPhone widget. Load its live guide only if requested. Never request a card or create a commitment during setup.
