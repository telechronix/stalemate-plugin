# Stalemate for Claude

Connect Stalemate with OAuth using the plugin’s **Connectors** tab. If you prefer to use a custom connector alone, add `stalemate` with `https://stalemate-production.up.railway.app/mcp` in [Claude’s connector settings](https://claude.ai/customize/connectors). Keep any existing connection.

Send this in a [new Claude chat](https://claude.ai/new).

```text
Set up Stalemate using the connected Stalemate MCP server.
```

The optional shortcut is `/stalemate:setup`. After the connection check, choose or skip reminders. Claude then explains the optional widget’s private link. Choose **Create widget** to continue in the same chat or **Skip** to finish. No card is needed for setup.

If you used 0.4.0 or earlier, update the plugin once to 0.5.0 for the new shortcuts. All six commands load their guides from Stalemate each time. If access fails, reconnect and try again.

Reminders saved in 0.4.0 can only call `list_commitments`. Ask to update the existing reminder during setup and confirm to use the live check-in guide on each run.

- `/stalemate:check-in` shows deadlines. Reminders never count as proof.
- `/stalemate:weekly-review` summarizes recent outcomes and charges.
- `/stalemate:commitments` helps plan and manage a commitment.
- `/stalemate:verify` requests an interactive verdict using fresh evidence and an eligible model.
- `/stalemate:widget` creates or updates Stalemate Today in a supported Claude chat.

**Keep the widget and chat private.** Anyone with the widget’s read-only link can see open commitment titles, dates, deadlines and daily totals without signing in. The link stays active after you disconnect OAuth.

[Claude’s widget creator](https://support.claude.com/en/articles/18999074-make-your-own-home-screen-widgets-with-claude-for-ios) checks the files from Stalemate before publishing. After confirmation, open Claude on your iPhone and approve access if prompted. Hold the Home Screen, then choose **Edit → Add Widget → Claude → Widgets → Add Widget → Choose → Stalemate Today**.

**Real charges are possible.** Keep write approvals enabled. Never paste credentials in chat. You can [revoke access](https://stalemate-production.up.railway.app/connect/) without ending your commitments.

[Privacy](https://www.stalemate.live/privacy-policy) · [Terms](https://www.stalemate.live/penalty-terms) · [Support](https://www.stalemate.live/support)
