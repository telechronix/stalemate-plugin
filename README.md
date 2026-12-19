# Stalemate for Claude

Find out what’s due, get a reminder before a deadline, or review the week. The plugin connects to [Stalemate](https://www.stalemate.live) with your own account.

**This beta uses real commitments.** Testing the connection and checking deadlines need no card. Missing a staked deadline or ending a commitment early can charge your card. Keep approval prompts on for writes. Never paste a password, card number or token into chat.

## Try it

1. [Open the Claude installer](https://claude.ai/customize/plugins/new?marketplace=telechronix%2Fstalemate-plugin&plugin=stalemate) and review the plugin. If the installer doesn’t open, go to [Customize](https://claude.ai/customize) → Plugins → Add → Add marketplace. Enter `telechronix/stalemate-plugin` and add Stalemate.
2. On the plugin’s **Connectors** tab choose Stalemate. Sign in with your own [Stalemate account](https://www.stalemate.live/account?signup=1) and review permissions. For reminders, prefer read-only access where offered.
3. Run `/stalemate:setup` in Cowork or ask Claude to use Stalemate setup. Choose whether to schedule reminders. Confirm the time and time zone. Check **Scheduled** for a single task.
4. Run `/stalemate:check-in` now. Seeing no active commitments on a new account is a successful test.

If automatic sign-in is unavailable, add a custom connector in Customize using `https://stalemate-production.up.railway.app/mcp` with OAuth. Choose Claude’s OAuth client (CIMD) or use the registered client ID `claude` with an empty secret for manual setup. A connector by itself supplies tools only. Avoid connecting twice.

## What each skill does

| Skill | Use |
| --- | --- |
| `setup` | Test your connection, opt into reminders or change their timing. |
| `check-in` | Read active deadlines and proof requirements. |
| `weekly-review` | Summarize the last seven days of results and recorded charges. |
| `commitments` | Plan terms, create a commitment, record a note or end a commitment interactively. |
| `verify` | Judge fresh evidence when requested. The service checks the submission and requires an eligible model. |

[Scheduled tasks](https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork) require an eligible paid Claude plan. Reminders can arrive late or pause for permissions. They never count as proof. The check-in skill requests only the active list. For stronger limits, restrict write tools in Claude. Keep your own reminder for important deadlines.

Each tester needs a separate login. Pause the scheduled task in Claude and [revoke access](https://stalemate-production.up.railway.app/connect/) to disconnect. Disconnecting leaves all commitments and deadlines in effect.

[Privacy](https://www.stalemate.live/privacy-policy) · [Commitment terms](https://www.stalemate.live/penalty-terms) · [Support](https://www.stalemate.live/support)
