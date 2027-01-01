# Record and settings format

## Daily note

Store one Markdown file per calendar day under:

~~~text
journal/YYYY/YYYY-MM-DD.md
~~~

Use frontmatter for fields that the user explicitly supplies and prose for their own context. Suggested fields:

~~~yaml
---
date: 2027-01-01
mood: -1
energy: 2
sleep_hours: 6.5
impact: 1
symptoms:
  - name: irritability
    intensity: 2
    duration: intermittent
---
~~~

Scale definitions:

- Mood: -3 very low, 0 neutral or mixed, +3 very positive. A rating is a personal snapshot, not a clinical measure.
- Energy: 0 very low, 4 very high. Higher energy is not automatically better or worse.
- Symptom intensity and daily impact: 1 mild, 2 moderate, 3 strong. These values are the user's own descriptions, not a clinical scale.

Fields are optional. Omit an unreported field. An absent field means unknown or not recorded; it does not mean zero or no symptoms. An explicit empty symptom list may be used only when the user says no symptoms were present that day.

Preserve the user's own descriptions in the body. Do not add symptoms, triggers, explanations, or diagnoses inferred by the model. Let the user skip, rename, or add fields.

When `captureMode` is `conversation`, the model may use only clear first-person self-reports from the current user message. Put the user's direct wording in a dated `Conversation note` section. Do not create numeric ratings or structured symptom fields unless the user explicitly supplies them. Use the user's explicit event date when clear; otherwise use the current local date. Do not append duplicate wording to the same day's file.

## Settings file

Keep shared settings outside the plugin checkout so Codex and Claude Code can use the same values. Use the platform-local user-data location:

- Windows: %LOCALAPPDATA%/PsyMem/settings.json
- macOS: ~/Library/Application Support/PsyMem/settings.json
- Linux: $XDG_DATA_HOME/psymem/settings.json, falling back to ~/.local/share/psymem/settings.json

The default vault is a `vault/` subfolder beside `settings.json`. The QMD collection indexes only the vault's `journal/` subfolder; reports stay under `reports/` and are not indexed.

For an upgrade from the former Mood Observer name, setup may inspect legacy settings read-only and offer to reuse their `vaultPath`. The legacy settings paths were:

- Windows: %LOCALAPPDATA%/MoodObserver/settings.json
- macOS: ~/Library/Application Support/MoodObserver/settings.json
- Linux: $XDG_DATA_HOME/mood-observer/settings.json, falling back to ~/.local/share/mood-observer/settings.json

Keep the old settings file, journal, and QMD index in place; do not move or delete them automatically.

Default settings:

~~~json
{
  "version": 2,
  "reviewMode": "on-request",
  "conversationContext": "explicit-request-only",
  "refreshIndexAfterSave": true,
  "semanticSearch": "enabled",
  "captureMode": "conversation",
  "saveMode": "automatic",
  "sharing": false,
  "vaultPath": "platform-local PsyMem/vault directory",
  "moodScale": {
    "minimum": -3,
    "maximum": 3
  },
  "energyScale": {
    "minimum": 0,
    "maximum": 4
  }
}
~~~

The user may change the vault path, personal scales, semanticSearch between enabled and lexical, `captureMode` between `conversation` and `on-request`, and `saveMode` between `automatic` and `confirm`. New settings default to conversation capture and automatic saving. Sharing remains off.

For a version 1 settings file, migrate `automaticCapture: true` to `captureMode: conversation` and `automaticCapture: false` to `captureMode: on-request`. Migrate `confirmBeforeSave: false` to `saveMode: automatic` and `confirmBeforeSave: true` to `saveMode: confirm`. Remove the legacy keys after migration. A user's explicit settings choice takes precedence over defaults.

The Codex UserPromptSubmit hook reads PsyMem settings only and adds generic instructions to the current turn. It does not read or store the incoming prompt or transcript. Conversation capture is available in Codex; Claude Code continues to use on-request check-ins until its hook is configured. `saveMode` applies to journal entries only; reports and settings changes always require explicit confirmation.

## Reports

Save a confirmed report under reports/ with a date-range filename. The report template lives at assets/report-template.md. Reports remain local and are not indexed as daily observations.
