---
name: setup
description: Start Stalemate setup, test access, choose reminders and optionally create the iPhone widget.
---

# Set up Stalemate

Call the connected Stalemate tool `get_stalemate_skill` with `{"name":"setup"}` on each request. Use only the current response’s instructions for this workflow. If access fails, the name differs, or the version or instructions are missing, stop and report the problem. Never use a cached guide.

Keep answers across sign-in. Confirm before scheduling. Finish or skip the reminder questions before offering the optional iPhone widget. Explain who can read its private link and that it stays active after OAuth disconnects. Get separate consent, then load the live widget guide in the same Claude chat without another command. Never request a card or create a commitment during setup.
