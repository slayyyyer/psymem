# PsyMem

<p align="center">
  <img src="assets/psymem-logo.png" alt="PsyMem logo: an eye arc above a rising sun and horizon" width="120" />
</p>

PsyMem is a private Codex and Claude Code plugin for mood and symptom notes. Use it for configurable conversation capture, explicit check-ins, insights across recorded days, assessment preparation, general psychology questions, and private reports.

It does not diagnose, screen, predict, or rule out a condition. A doctor or mental health professional completes formal assessment.

## Commands

Claude Code commands:

- /psymem:setup
- /psymem:check-in
- /psymem:insights
- /psymem:assessment
- /psymem:consult
- /psymem:report
- /psymem:settings

In Codex, invoke the PsyMem skill and name the action, for example: “Use PsyMem insights for the last 14 days.”

## Installation

This repository is a local plugin source.

For Codex, run this from the repository root:

~~~powershell
codex plugin marketplace add .
~~~

Restart the Codex desktop app, open the Plugins Directory, choose PsyMem, and install it. Its local marketplace entry requests default installation.

For a one-session Claude Code load, run this from the repository root:

~~~powershell
claude --plugin-dir .
~~~

To install it persistently for your user account from this local marketplace, run:

~~~powershell
claude plugin marketplace add .
claude plugin install psymem@psymem-local
~~~

The plugin manifest requests that an installed plugin start enabled. The marketplace install is persistent; `--plugin-dir` only loads the plugin for one session.

Users can disable the plugin through the host's normal plugin controls.

## Capture behavior

PsyMem has two independent settings:

- `captureMode`: `conversation` (default) considers the current user message for clear first-person mood, symptom, sleep, energy, or daily-impact reports; `on-request` captures only when the user explicitly starts a check-in.
- `saveMode`: `automatic` (default) saves clear user-reported details without a second confirmation; `confirm` previews the proposed entry and waits for the user's approval.

In Codex, the bundled UserPromptSubmit hook reads PsyMem settings only and adds general capture instructions to the current model turn. It does not read or store prompts or transcripts. The model saves only direct self-reports from the current user message, without interpreting tone or inferring a condition. Plugin hooks remain inactive until the user reviews and trusts them in Codex.

Conversation capture is currently supported in Codex. Claude Code continues to use explicit check-ins. The local settings and journal are shared, but capture behavior is host-specific.

## QMD setup

QMD is not bundled. It requires Node.js 22 or newer. Install QMD yourself if needed:

~~~powershell
npm install -g @tobilu/qmd
~~~

Then invoke the setup command. Setup will show the chosen local data folder and journal scope. It uses a dedicated QMD index named psymem, separate from your default QMD index. If that named index already exists with unexpected collections, setup stops and shows them before changing anything. After you confirm the path and scope, the suggested commands are:

~~~powershell
qmd --index psymem collection add "<journal folder>" --name psymem-journal
qmd --index psymem context add qmd://psymem-journal "Private user-entered mood and symptom journal"
qmd --index psymem update
qmd --index psymem embed
~~~

The plugin does not run these commands without showing the path and getting your confirmation. These commands use the dedicated index rather than updating other QMD collections. If semantic search fails, it uses lexical QMD search.

After a saved journal entry, the plugin refreshes and embeds this index by default. You can turn either setting off. Before index-wide maintenance, the plugin checks that the dedicated index contains only the PsyMem journal collection and that its configured path matches the configured journal folder. If a refresh fails or the configured path differs, the saved note stays in place and the plugin tells you that search may be stale.

QMD embedding uses local model files and may need to download them on first use. The setup command shows this before embedding; you can use lexical search without embeddings.

## Storage and privacy

The default settings file is in a platform-local PsyMem data folder:

- Windows: %LOCALAPPDATA%/PsyMem/settings.json
- macOS: ~/Library/Application Support/PsyMem/settings.json
- Linux: $XDG_DATA_HOME/psymem/settings.json, or ~/.local/share/psymem/settings.json

By default, the vault is a `vault/` subfolder beside `settings.json`. QMD indexes only `vault/journal/`; private reports are stored under `vault/reports/` and are not indexed. Setup shows the resolved paths before writing settings or changing the QMD index.

If you previously set up the former Mood Observer build, PsyMem leaves its old settings, journal files, and QMD index untouched. Setup can show the prior vault path and reuse it after you confirm. The PsyMem settings file and `psymem` QMD index are separate.

The journal and private reports use the local vault path saved in settings. You can change the path from the settings action. Open, edit, or delete Markdown files under the vault's `journal/` and `reports/` folders with your usual editor or file manager. Conversation capture and automatic saving are configurable; sharing remains off.

If you choose a folder that your operating system syncs to a cloud service, that service may sync its files. The plugin itself does not send or share them.

QMD search runs locally, but retrieved note text enters the current Codex or Claude conversation context and may be processed under that host's privacy settings. Local search does not mean the whole workflow stays on-device.

## Behavior

- Insights describe recorded patterns, dates, coverage, gaps, and uncertainty.
- Assessment organizes recorded information and questions for a professional; it cannot diagnose.
- Consult answers general psychology questions from the linked reference pack and can explain text from formal assessment results without replacing the clinician's interpretation.
- Report creates a private Markdown file for your own review. Sharing and export are unavailable.

The reference notes are short paraphrases of the [NIMH depression guide](https://www.nimh.nih.gov/health/publications/depression) and the [CCI mood and symptom monitoring guide](https://www.cci.health.wa.gov.au/-/media/CCI/Mental-Health-Professionals/Bipolar-Disorder/Bipolar-Information-Sheets/Bipolar-Information-Sheet---06---Mood-and-Symptom-Monitoring.pdf). Their examples are not used as diagnostic checklists.
