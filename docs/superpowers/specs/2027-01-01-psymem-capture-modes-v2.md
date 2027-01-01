# PsyMem configurable capture modes

**Status:** Current capture behavior for PsyMem 0.2.0

## Decision

Journal capture and save behavior are independently configurable. Defaults are conversation capture and automatic saving.

| Setting | Option | Behavior |
| --- | --- | --- |
| `captureMode` | `conversation` | In Codex, consider only the current user message for a clear first-person self-report. |
| `captureMode` | `on-request` | Capture only after the user explicitly starts a check-in. |
| `saveMode` | `automatic` | Save direct user-reported details without a second confirmation. Default. |
| `saveMode` | `confirm` | Preview the full journal entry and save only after the user confirms. |

This provides four combinations: conversation + automatic, conversation + confirm, on-request + automatic, and on-request + confirm.

## Capture boundary

Conversation capture is limited to the current user message in an active Codex conversation. Capture only clear first-person reports about the user's own mood, symptoms, energy, sleep, daily impact, or context they explicitly want remembered. Do not infer from tone, casual phrasing, questions, hypotheticals, quotations, reports about another person, assistant text, earlier turns, transcripts, files, or other applications.

The Codex UserPromptSubmit hook reads PsyMem settings only and adds generic instructions to the current model turn. It does not read or store the prompt or transcript. The model applies the capture instructions to the current user message it already received. Plugin-bundled hooks require the user's review and trust before Codex runs them.

Claude Code remains on-request until a Claude hook is added. The settings and journal are shared, but conversation capture is currently Codex-specific.

## Journal writes

Automatic saving applies to journal entries only. Store only the user's direct wording and fields explicitly supplied. Do not invent ratings, symptoms, duration, context, or explanations. Use one daily file per date and avoid duplicate wording. A save should be briefly acknowledged. When confirmation mode is selected, show the exact proposed note and path before writing.

Reports and settings changes always require a preview and explicit confirmation, regardless of `saveMode`. Sharing remains off. Journal and report files stay in the selected local vault. Do not send journal text to an external source.

After a journal save, refresh the dedicated QMD index only if enabled. Verify it contains only the expected `psymem-journal` collection and that the collection path matches the configured journal folder before update or embed.

## Settings migration

Settings version 1 used two booleans. Migrate `automaticCapture: true` to `captureMode: conversation`, and `false` to `on-request`. Migrate `confirmBeforeSave: false` to `saveMode: automatic`, and `true` to `confirm`. Remove the old fields after migration. New installations default to `captureMode: conversation` and `saveMode: automatic`.
