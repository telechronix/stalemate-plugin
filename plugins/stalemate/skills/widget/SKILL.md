---
name: widget
description: Check, publish, update or troubleshoot the bundled Stalemate Today iPhone widget in Claude using the current user's read-only Stalemate connector.
---

# Stalemate Today

## Before creation

- During onboarding, finish the [setup questions](../setup/SKILL.md) and obtain the widget choice first. An explicit widget request or a yes to that offer suffices. A reminder yes does not. For a standalone widget request, skip unrelated setup. Reuse the current chat and connection.
- Use a regular Claude chat with widget creation available. In Cowork or Code direct the user to regular chat on the same account, then Stalemate’s **widget** skill. Check [eligibility](https://support.claude.com/en/articles/18999074-make-your-own-home-screen-widgets-with-claude-for-ios) if blocked. Never substitute a web preview.
- Confirm one authorized Stalemate connector that offers read access to `list_commitments`. Use the plugin’s **Connectors** tab and OAuth if missing. Resolve an ambiguous display name before building. Never request credentials. Stop on blocked access or if the widget needs write permissions.

## Use the files as shipped

Give short, visible updates at real transitions. Do not invent percentages, a download, or successful checks. If the host cannot stream messages, report the actual stages in the next response.

1. **Loading Stalemate Today…** Copy [widget.js](assets/widget.js) and [widget.json](assets/widget.json) from this installed skill together into the widget creator’s working folder. The rook and board are inline vector paths in the code. Do not generate a new design, fetch remote code or ask an LLM to interpret commitments. If the files cannot be read, stop. Ask for the Stalemate Today backup attachment from [website setup](https://www.stalemate.live/#claude-setup) or an updated plugin. Use the delimited files from that attachment as the same pair.
2. **Files loaded. Checking the widget…** Only after both files are present, bind `connector.name` in the working JSON to the exact authorized display name when it differs. Keep the sole tool `list_commitments`, empty hosts and all other permissions unchanged. Run the host’s widget checker and review its previews. Never author `preview.json` yourself. If rejected, report the precise issue and stop instead of silently generating replacement code or broadening access.
3. **Checks passed. Publishing…** Publish the widget artifact with both checked files and the host-generated preview. For updates use the existing artifact in its original chat. Check for an existing result after a timeout before retrying. If publication fails or needs approval, report that state and stop.
4. **Stalemate Today is ready.** Say this only after confirmed publication. On iPhone open Claude and review **Allow** or **Update** for read access. Hold the Home Screen, choose **Edit → Add Widget → Claude → Widgets (medium) → Add Widget → Choose → Stalemate Today**. Placement stays with the user.

No Stalemate app or scheduled task is required. iOS controls refresh timing. Open Claude at least weekly. A refresh may count toward usage. If automatic loads are restricted, use the widget’s Load button. A missing deadline never proves completion.
