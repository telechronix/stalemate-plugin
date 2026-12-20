# Stalemate for Claude

Connect once to check deadlines, set reminders and review your commitments. All six workflows and the iPhone widget files come from the Stalemate MCP server. The Claude plugin adds optional slash commands.

## Get started without a plugin

1. Keep your existing Stalemate connection if you have one. Otherwise, add a custom connector named `stalemate` in [Claude’s connector settings](https://claude.ai/customize/connectors) using this address.

   ```text
   https://stalemate-production.up.railway.app/mcp
   ```

2. Connect with OAuth. Sign in or [create an account](https://www.stalemate.live/account?signup=1) and review the permissions. Prefer read-only access for reminders. If manual OAuth settings are needed, use client ID `claude` and leave the secret empty.
3. Send this in a [new Claude chat](https://claude.ai/new).

   ```text
   Set up Stalemate using the connected Stalemate MCP server.
   ```

An empty account is fine. Once Claude checks the connection, confirm a reminder schedule or skip reminders. Claude then explains the optional widget’s private link. Choose **Create widget** to continue in the same chat or **Skip** to finish. Setup needs no card.

**Real charges are possible.** Missing a staked deadline or ending a commitment early can charge your card. Keep write approvals enabled. Never paste passwords, payment details or tokens into chat.

## Six workflows

Use plain language with the connector. The shortcuts in the last column are optional.

| Ask Claude | What happens | Plugin shortcut |
| --- | --- | --- |
| Set up Stalemate | Test access, choose reminders, then decide on the iPhone widget. | `/stalemate:setup` |
| What’s due in Stalemate? | Check active deadlines and required proof. | `/stalemate:check-in` |
| Review my Stalemate week | Summarize recent results and recorded charges. | `/stalemate:weekly-review` |
| Help me plan a commitment | Draft terms. Creating, adding a note or ending a commitment requires explicit confirmation. | `/stalemate:commitments` |
| Verify my commitment | Request a verdict using fresh evidence and an eligible model. Submissions are permanent. | `/stalemate:verify` |
| Make my Stalemate widget | Check and publish Stalemate Today in a supported Claude chat. | `/stalemate:widget` |

[Scheduled tasks](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork) require a compatible client and plan. They can run late or pause for permissions. A reminder never counts as proof. Keep your own reminder for important deadlines.

### Add the iPhone widget

**Keep the widget and chat private.** Anyone with the widget’s read-only link can see open commitment titles, dates, deadlines and daily totals without signing in. The link stays active after you disconnect OAuth. You can use reminders without sharing a link with the widget.

[Claude’s widget creator](https://support.claude.com/en/articles/18999074-make-your-own-home-screen-widgets-with-claude-for-ios) requires an eligible plan, the current Claude app and iOS 26.4 or later. After you opt in, Claude loads the two widget files, checks them and publishes your personal widget. Once Claude confirms publication, open the chat on your iPhone and approve access if prompted. Hold the Home Screen and choose **Edit → Add Widget → Claude → Widgets → Add Widget → Choose → Stalemate Today**.

The widget loads the five most urgent open commitments first. Use the arrows to page through them and **More** (… on small) to load the next five. On medium and larger widgets, the stack button switches between Today, Focus and Progress. Refresh returns to the first five. iOS controls refresh timing. Open Claude at least weekly. For a design update, ask Claude to update the existing widget in its original chat.

## Optional slash commands

[Install the Claude plugin](https://claude.ai/customize/plugins/new?marketplace=telechronix%2Fstalemate-plugin&plugin=stalemate) and connect Stalemate once. If needed, add the marketplace `telechronix/stalemate-plugin` in [Claude Plugins](https://claude.ai/customize/plugins). Avoid duplicate connections.

**Upgrading from 0.4.0 or earlier?** Sync your marketplace once to get 0.5.0, or replace an uploaded plugin with the new version. If you prefer the connector alone, you can skip the plugin and use plain language. Future changes to guides and widget files come from the server. Changes to the shortcuts themselves still require a plugin update. Existing published widgets and saved schedules keep their own configuration.

Reminders created with 0.4.0 only allow `list_commitments`. To load the latest check-in guide on every run, ask Stalemate to update your existing reminder during setup and confirm the change. Keep the same schedule to avoid duplicates.

Each person signs in separately. To disconnect, pause scheduled tasks and [revoke OAuth access](https://stalemate-production.up.railway.app/connect/). Commitments, deadlines and existing widget links stay active.

## Development and checks

The backend owns the guides and widget files under `Backend/stalemate/api/skills/`. Each shortcut calls the standard read-only MCP tool `get_stalemate_skill` with its exact name. A missing tool, incomplete response or wrong name stops the workflow. No native Skills over MCP extension is required.

- Run `python tools/test_plugin.py` to check all six shortcuts and the companion ZIP offline.
- The widget rendering tests live alongside the backend. Claude’s checker and a real iPhone are still needed to validate publishing.
- Run `python tools/package_widget.py` to build the optional ChatGPT handoff helper. Upload `Stalemate-ChatGPT-Widget.zip` in a workspace with plugin upload access. This helper explains the Claude handoff and Safari shortcut. It contains no connector or widget code.

[Privacy](https://www.stalemate.live/privacy-policy) · [Commitment terms](https://www.stalemate.live/penalty-terms) · [Support](https://www.stalemate.live/support)
