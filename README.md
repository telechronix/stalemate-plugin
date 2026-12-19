# Stalemate for Claude

Find out what’s due, get a reminder before a deadline, or review the week. The plugin connects to [Stalemate](https://www.stalemate.live) with your own account.

**This beta uses real commitments.** Testing the connection and checking deadlines need no card. Missing a staked deadline or ending a commitment early can charge your card. Keep approval prompts on for writes. Never paste a password, card number or token into chat.

## Try it

1. [Open the Claude installer](https://claude.ai/customize/plugins/new?marketplace=telechronix%2Fstalemate-plugin&plugin=stalemate) and review the plugin. If the installer doesn’t open, go to [Customize](https://claude.ai/customize) → Plugins → Add → Add marketplace. Enter `telechronix/stalemate-plugin` and add Stalemate.
2. On the plugin’s **Connectors** tab choose Stalemate. Sign in with your own [Stalemate account](https://www.stalemate.live/account?signup=1) and review permissions. For reminders, prefer read-only access where offered.
3. In a regular Claude chat, select **Stalemate → setup** from the skills menu. Choose **Create widget** or **Skip** when prompted. If you also want reminders, confirm their time and time zone separately. Check **Scheduled** for a single task.
4. Run `/stalemate:check-in` now. Seeing no active commitments on a new account is a successful test.

If automatic sign-in is unavailable, add a custom connector in Customize using `https://stalemate-production.up.railway.app/mcp` with OAuth. Choose Claude’s OAuth client (CIMD) or use the registered client ID `claude` with an empty secret for manual setup. A connector by itself supplies tools only. Avoid connecting twice.

## What each skill does

| Skill | Use |
| --- | --- |
| `setup` | Test your connection, create an optional iPhone widget and choose reminders. |
| `widget` | Ask Claude to create a personal iPhone Home Screen widget from the Stalemate connection. |
| `check-in` | Read active deadlines and proof requirements. |
| `weekly-review` | Summarize the last seven days of results and recorded charges. |
| `commitments` | Plan terms, create a commitment, record a note or end a commitment interactively. |
| `verify` | Judge fresh evidence when requested. The service checks the submission and requires an eligible model. |

[Scheduled tasks](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork) require an eligible paid Claude plan. Reminders can arrive late or pause for permissions. They never count as proof. The check-in skill requests only the active list. For stronger limits, restrict write tools in Claude. Keep your own reminder for important deadlines.

## iPhone widget through Claude

You only need Claude on your iPhone. The [Claude widgets beta](https://support.claude.com/en/articles/18999074-make-your-own-home-screen-widgets-with-claude-for-ios) requires Pro, Max or Ultra, the current Claude app and iOS 26.4 or later.

1. In **setup**, choose **Create widget** or reply yes. Claude uses the saved design immediately, even on an empty account. If you skipped this earlier, select **widget** from Stalemate’s skills later.
2. After Claude confirms creation, open Claude on the iPhone. Hold the Home Screen and choose **Edit → Add Widget → Claude → Widgets (medium) → Add Widget → Choose → Stalemate Today**.
3. Review the requested access. The widget needs read access to Stalemate only. If that isn't available, stop. Each person generates their own widget. No scheduled task is required.

Today shows up to three reported deadlines. Where Claude supports a local view button, Focus shows the earliest and Progress separates upcoming and past-due deadlines. A previous proof window can hide a newer deadline. Use the website for the full record. Refresh timing depends on iOS and may consume Claude usage. Reopen Claude at least weekly.

Each tester needs a separate login. Pause the scheduled task in Claude and [revoke access](https://stalemate-production.up.railway.app/connect/) to disconnect. Disconnecting leaves all commitments and deadlines in effect.

[Privacy](https://www.stalemate.live/privacy-policy) · [Commitment terms](https://www.stalemate.live/penalty-terms) · [Support](https://www.stalemate.live/support)

## ChatGPT widget setup

Run `python tools/package_widget.py` from the repository root and upload `Stalemate-ChatGPT-Widget.zip` under Plugins in a workspace with upload access. During onboarding choose **Set up in Claude**, **Safari shortcut** or **Skip**. The Claude option walks you through Stalemate’s setup skill. The Safari shortcut opens [My commitments](https://www.stalemate.live/commitments). The helper includes no MCP server. ChatGPT plugins currently have no documented way to create a custom iPhone Home Screen widget.
