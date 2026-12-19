---
name: widget
description: Create, update or troubleshoot a personal Stalemate Home Screen widget in Claude for iPhone, including Today, Focus and Progress.
---

# Stalemate on iPhone

No Stalemate app is required. A **Create widget** selection or affirmative reply during Stalemate setup is already a request to create the widget. Continue here with the connected account in the same conversation. Never require the person to repeat the request or run another command.

- **Claude’s widget creator is available.** Read the [widget brief](references/claude-widget.md) and use the built-in creator now without a design interview. Use the bundled [rook icon](../../.claude-plugin/icon.png) if the creator supports local assets. When updating, edit in the original chat or through Artifacts. Check for a result before retrying after a timeout.
- **This host lacks widget creation.** Explain briefly. If the person is in Cowork or Code, guide them to a regular Claude chat on the same account and have them select Stalemate’s widget skill from the skills menu. Only offer the [copyable brief](references/claude-widget.md) if the plugin is unavailable there. For edits use the original chat. Never substitute a website or mockup.
- **Connection issue.** Use the plugin’s Stalemate connector if already connected. Otherwise help the user sign in through Claude’s Connectors with OAuth read access. For manual setup the server is `https://stalemate-production.up.railway.app/mcp`. Avoid duplicates. If a custom connector is unreachable, try naming it **Stalemate**. Respect blocked access. Never request credentials in chat or bypass restrictions.

## Finish

Report only confirmed creation or updates. Only the user can place the widget. Open Claude once on iPhone. Hold the Home Screen, then **Edit → Add Widget → Claude → Widgets (medium) → Add Widget → Choose → Stalemate Today**. Review **Allow** or **Update** in Claude when prompted. Stop if write access is required. Buttons and exact artwork depend on the creator. Widget refreshes can count toward Claude usage limits.

[Claude’s widget guide](https://support.claude.com/en/articles/18999074-make-your-own-home-screen-widgets-with-claude-for-ios) covers the beta requirements (Pro, Max or Ultra, current Claude app, iOS 26.4+, non-incognito chat). iOS decides refresh timing. Open Claude at least weekly for connector updates.
