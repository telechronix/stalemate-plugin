# Stalemate for Gemini

See what’s due next and review the last seven days. The skill works in the consumer Gemini app. The separate Connected App provides read-only access to your Stalemate account.

## Try the sample now

1. Download `Stalemate-Gemini.zip` from the pilot or build it below. Keep it zipped.
2. On [Gemini](https://gemini.google.com/), open **Customize → Skills → Create → Upload**. If Customize is hidden, open **More** in the sidebar. Select the ZIP, review the instructions and finish adding the skill.
3. Ask **Show a Stalemate sample**. You should see fictional applications and piano practice with an explicit sample label. No sign-in to Stalemate is needed.

Google supports [skill ZIP uploads](https://support.google.com/gemini/answer/17094296?hl=en) for signed-in adults. The file contains the instructions and Stalemate’s rook. It contains no credentials or executable scripts.

## Connect your account after the pilot server is available

Use the address provided by the pilot owner for testing. The planned production address below requires a separate backend deployment. It is not an install link.

```text
https://stalemate-production.up.railway.app/gemini/mcp
```

1. On the Gemini website, open **Settings → Connected Apps → Custom apps**. Add the Gemini address. If Connected Apps is inside Personal Intelligence, open it there. A custom app currently requires a personal US account, age 18+, English and History enabled. See [Google’s setup guide](https://support.google.com/gemini/answer/17209137?hl=en).
2. Sign in on Stalemate and check the callback and permissions. Approve only a connection you started. Stop if prompted for write access, secrets or a private link.
3. On web or mobile, type `@`, select **Stalemate** and ask **What’s due in Chicago?** Try **Show the next five** or **How did my last seven days go?** You can get the answer in chat even when the host omits the inline card.

Gemini can see open titles, deadlines, proof types and counts, plus seven days of aggregate outcomes. It cannot create or bail on commitments, submit proof, handle money or install a widget. The optional reminder wording does not schedule anything. Revoke access from Stalemate’s Assistant access page or unlink the custom app in Gemini. Removing the skill alone leaves the connection in place.

## Build and check

From the repository root with Python 3, run

```sh
python gemini/test_package.py
python gemini/package.py Stalemate-Gemini.zip
```

For a live pilot, connect two different test accounts in separate browser profiles. Check that each sees only its own titles and totals. Revoke one and repeat both requests. Only the revoked account should need to reconnect. Do not use real payments for this test.
