# Stalemate for Gemini

See what’s due next and review the last seven days in Gemini. **No download, skill upload or developer mode is required for a check-in.**

## Connect Stalemate

This pilot requires the Gemini backend deployment. Use the setup link provided by the pilot owner. The planned production setup page is `https://stalemate-production.up.railway.app/gemini/`. Don’t use it until that deployment is confirmed.

1. On a computer, open the setup link and select **Copy link & open Gemini**. The same button is on Stalemate’s Assistant access page.
2. In Gemini, paste under **Custom apps**, choose **Next**, then sign in to Stalemate and approve read access. If asked for a name, use **Stalemate**.
3. Type **@**, select **Stalemate** and ask **What’s due today?** Try **Show the next five** or **How did my last seven days go?** You can now use the connection on mobile too.

If you’re invited to the [Google Connected Console preview](https://developers.google.com/connected-apps/gpc/perform-the-steps), go directly to step 3 with the invited account. Sign in when prompted.

If copying is blocked, use **Copy the link manually** on the setup page, then open [Gemini settings](https://gemini.google.com/apps). Google currently limits [custom apps](https://support.google.com/gemini/answer/17209137?hl=en) to people in the US aged 18+ using English, a personal Google account and History.

Gemini can see open titles, deadlines, proof types and counts, plus seven days of aggregate outcomes. It cannot create or end commitments, submit proof, handle money or install a widget. Approve only a connection you started. Stop if prompted for write access, secrets or a private link. Revoke access from Stalemate’s Assistant access page or unlink the app in Gemini.

## Optional sample without an account connection

1. Download `Stalemate-Gemini.zip` from the pilot or build it below. Keep it zipped.
2. On [Gemini](https://gemini.google.com/), open **Customize → Skills → Create → Upload**. If Customize is hidden, open **More** in the sidebar. Select the ZIP, review the instructions and finish adding the skill.
3. Ask **Show a Stalemate sample**. You should see fictional applications and piano practice with an explicit sample label. No sign-in to Stalemate is needed.

Google supports [skill ZIP uploads](https://support.google.com/gemini/answer/17094296?hl=en) for signed-in adults. The file contains the instructions and Stalemate’s rook. It contains no credentials or executable scripts.

The optional reminder wording does not schedule anything. Removing a skill leaves any separate app connection in place.

## Build and check

From the repository root with Python 3, run

```sh
python gemini/test_package.py
python gemini/package.py Stalemate-Gemini.zip
```

For a live pilot, connect two different test accounts in separate browser profiles. Check that each sees only its own titles and totals. Revoke one and repeat both requests. Only the revoked account should need to reconnect. Do not use real payments for this test.
