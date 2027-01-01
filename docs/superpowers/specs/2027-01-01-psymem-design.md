# PsyMem plugin design

**Date:** 2027-01-01  
**Status:** Implemented in V1  
**Scope:** Shared skill core packaged for Codex and Claude Code

> Capture and save behavior in this V1 baseline was superseded by [the configurable capture modes design](2027-01-01-psymem-capture-modes-v2.md). Use the v2 design and current skill/settings references for capture behavior.

## Intent

Build a small, user-directed plugin that helps one person keep consistent daily mood and symptom notes, find relevant earlier notes with QMD, and reflect carefully on what they have recorded. V1 is for private introspection.

The plugin does not passively watch conversations or other apps. It records only information the user deliberately provides for a log and confirms before saving. It is an observation aid, not a diagnostic or treatment tool.

## Goals

- Offer a quick daily entry with optional mood, symptoms, context, sleep, energy, and day-to-day impact.
- Keep notes in a user-selected local Markdown folder with a predictable date-based layout.
- Use QMD to find relevant journal notes across time; read the bundled psychology references directly.
- Produce reviews that show coverage, dates, examples, and uncertainty.
- Provide separate check-in, insights, assessment, consult, report, and settings workflows.
- Make behavior configurable from either plugin, with the plugin enabled by default after installation.
- Package the same behavior for Codex and Claude Code using shared Agent Skills content and small host-specific wrappers.
- Include a concise, cited psychology reference pack that distinguishes general information from the user's observations.

## Non-goals and anti-goals

- Diagnose, screen for, predict, or rule out a mental health condition.
- Recommend, change, or evaluate medication or treatment.
- Infer symptoms from casual chat, writing style, calendar events, or other apps.
- Treat a mood score or symptom checklist as a clinical instrument.
- Claim that an observed association caused a mood change.
- Send notes to a hosted database, add telemetry, or create a clinician account.
- Share, publish, or export journal content in V1.
- Index folders beyond the user-selected journal folder.

## Approaches considered

1. **Shared skill core with Codex and Claude wrappers (chosen).** One source of behavioral instructions, templates, and references, packaged with each host's manifest and local QMD configuration. This keeps the psychology guidance and logging rules consistent while using each host's installation format.
2. **Two independent native plugins.** This allows deeper customization for each host, but duplicates the most sensitive instructions and creates a drift risk.
3. **A local tracking service plus plugins.** This could enforce a schema and compute trends centrally, but adds a service and more code for a workflow that can be handled with Markdown files and a small deterministic summary helper.

## Design

### Package layout and host integration

Maintain a shared source for the Agent Skill, note template, reference notes, and safety rules. Produce two installable packages from that source:

- A Codex plugin with a portable plugin manifest and the shared skill files.
- A Claude Code plugin with its plugin manifest and the same skill files.

The packages expose equivalent actions: setup, check in, inspect insights, assess recorded observations, consult local psychology references, prepare a private report, and open settings. Host-specific command names may differ, but the shared skill defines the same inputs, save rules, and output format. The skill uses QMD's local CLI with a dedicated named index, psymem, so index and update commands do not operate on the user's default QMD index. It indexes only the user-selected journal folder; the bundled psychology reference notes are read directly from the plugin. Before index-wide maintenance, the skill verifies both the expected collection set and the configured journal path. The plugin does not install or duplicate a QMD MCP server. Where the host's marketplace supports it, installation defaults to enabled; users retain the host's normal ability to disable the plugin. Enabled means its on-request commands are available, not that it runs monitoring hooks.

QMD is an external prerequisite. Setup gives the user the installation steps, checks that the QMD command is available, and explains how the selected journal folder will be indexed in the dedicated psymem index. The plugin must not silently add a QMD collection, create embeddings, or change host MCP settings or the user's default QMD index. Those changes happen only in the explicit setup workflow after the user has chosen the folder and seen what will be indexed. If the named index already exists with unexpected collections, pause and show them before changing it. If semantic search is unavailable, use QMD's lexical search and say so.

QMD is used to retrieve notes and reference documents. It is not treated as a complete time-series database: date-range reviews read all journal entries in the requested interval so that semantic ranking cannot omit days. A local helper may parse frontmatter and calculate counts or simple summaries deterministically.

### Configuration and defaults

The plugin is enabled by default at installation, and its commands are available without a separate opt-in. A shared settings file in the platform-local user-data directory keeps Codex and Claude Code behavior aligned. A settings action in either plugin shows and changes these values:

- Journal folder: defaults to the platform-local PsyMem directory outside the current code repository and can be changed during first setup.
- Review mode: on-request by default. The plugin can search existing journal notes when the user invokes a review. Conversation history is included only when the user explicitly asks to use it.
- Refresh the dedicated QMD index after a confirmed journal save: on by default after the user approves the index during setup; can be turned off in settings.
- Automatic capture: off. No background observation, inferred daily entry, or unsolicited prompt is enabled.
- Save confirmation: required. This is a fixed safety boundary; the plugin always previews a proposed entry before writing.
- Sharing: unavailable in V1. Notes stay private in the selected local folder.
- Optional fields and personal rating scales: user-configurable, with plain-language descriptions kept beside the values.

Installation enables the plugin, but first use still presents the default storage location and QMD collection scope before creating or indexing the journal. The user can accept the defaults or change them. The first release is for the user's own journal; tracking another person is out of scope.

### Local note model

Use one Markdown file per calendar day, grouped by year, such as:

    journal/2027/2027-01-01.md

Each file has frontmatter for values the user explicitly supplied and a readable body for context. Suggested optional fields:

- Date and, if useful, local time.
- Mood rating using a simple, clearly labeled personal scale.
- Energy or activation rating.
- User-named symptoms and their perceived intensity or duration.
- Sleep quantity or quality, if the user wants to track it.
- Relevant events, stressors, routines, social contact, physical sensations, or activities.
- Effect on usual responsibilities and daily activities.
- What helped, what the user wants to remember, or a question they want to revisit.

The template explains each scale in plain language and permits blanks, free text, and skipped fields. Missing data are never converted to zero or interpreted as “no symptoms.” The user may revise or delete their own files.

### Workflows

**Setup:** Explain the local storage and model-context privacy boundary; ask the user to choose a vault location; show the planned folder and dedicated QMD named index; then create the folder/template and configure that index only after the user confirms setup. Never index the whole home directory or touch the user's default QMD index.

**Check in:** Start only when the user asks to log or clearly supplies an entry for that purpose. Ask only for missing fields that matter; make every field optional. Show the complete proposed Markdown entry and save only after the user confirms. Do not fill gaps by interpreting prior conversation.

After a confirmed save, refresh the dedicated QMD index only if the user enabled this setting during setup. Before index changes, confirm that the named index contains only the expected journal collection. If QMD refresh or embedding fails, keep the saved note and explain that search may be stale; direct file reading remains available.

**Insights:** Read every dated entry in the requested range, report the number of days recorded and missing days, then summarize only what appears in those records. Separate direct observations from possible associations. Include date ranges and representative examples, note contradictions, and state when there is too little or uneven data to describe a pattern. Never imply causality or use a threshold to label a condition.

**Assessment:** The requested command name “diagnose” would imply a clinical determination, which this plugin must not make. V1 uses “assessment” instead. It organizes the user's own recorded symptoms by timing, frequency, duration, perceived intensity, and impact; identifies missing context and questions the user may want to reflect on; and helps the user prepare to seek a qualified professional's assessment when they want one. It does not name, rank, confirm, or rule out disorders.

**Consult:** Answer general psychology and self-reflection questions from the plugin's source-linked reference pack. If the user provides formal assessment results, summarize what the document says and explain its terms while distinguishing the clinician's stated findings from the plugin's summary. Do not reinterpret scores as a diagnosis, contradict the clinician, recommend treatment, or present the interaction as a clinical consultation.

**Report:** On request, assemble a private Markdown report from the user's selected date range. Include coverage, a dated symptom and mood timeline, recurring observations, context the user recorded, functional impact, uncertainties, and questions the user wants to raise with a professional. Show the draft before saving it under the local reports folder. The report is for the user's own review; the plugin does not send, publish, or share it.

**Settings:** Show the effective shared configuration, explain each option in plain language, and let the user update it from Codex or Claude Code. The setting controls when the workflow may run; it never authorizes background monitoring or bypasses save confirmation.

### Psychology reference pack

There is no dedicated psychology skill in the available local skill catalog. The plugin will supply its own short, source-linked reference notes, written in original wording. The initial pack should cover:

- Self-monitoring as a way to notice changes and bring observations to a professional.
- Recording timing, frequency, duration, context, and effect on ordinary activities.
- Why a single mood rating or symptom does not establish a diagnosis.
- Why possible patterns and correlations in a personal diary are not proof of cause.
- Neutral, optional context fields such as sleep, activity, stressors, and social connection.

Every reference note includes its source, a brief paraphrase, the limits of the source, and a review date. Do not copy worksheets or long passages into the plugin. Initial sources:

- [NIMH: Depression](https://www.nimh.nih.gov/health/publications/depression) — describes symptoms and notes the relevance of their duration, frequency, severity, and effect on activities; diagnosis belongs with a health professional.
- [Centre for Clinical Interventions: Mood and Symptom Monitoring](https://www.cci.health.wa.gov.au/-/media/CCI/Mental-Health-Professionals/Bipolar-Disorder/Bipolar-Information-Sheets/Bipolar-Information-Sheet---06---Mood-and-Symptom-Monitoring.pdf) — provides a self-monitoring example and recommends discussing observations with a professional. Its bipolar-specific worksheet is a source for general recording concepts, not a checklist or diagnostic rule for this plugin.

Implementation references:

- [QMD project](https://github.com/tobi/qmd) and its [QMD skill](https://github.com/tobi/qmd/blob/main/skills/qmd/SKILL.md) — local Markdown search, retrieval, and MCP setup.
- [OpenAI plugin packaging](https://developers.openai.com/plugins/build/plugins) — portable plugin manifest, skills, MCP configuration, and default installation policy.
- [Claude Code plugin installation](https://code.claude.com/docs/en/plugins/install) — host plugin packaging, enablement, configuration, and installation scope.

### Safety and privacy

- When a user reports immediate danger or self-harm intent, pause trend analysis and respond to the immediate concern with supportive language and encouragement to contact a trusted person or local emergency/crisis support. Do not assign a risk score or infer safety from prior entries.
- QMD's search can run locally, but notes retrieved for analysis enter the active Codex or Claude conversation context and may be processed under that host's service and privacy settings. Explain this before setup; never promise that use of a local index means the entire workflow is local.
- Keep all files in the user-selected folder. No network service is added by this plugin. Any model-backed QMD features remain the user's local QMD configuration.
- Do not include sensitive notes in logs, telemetry, or generated examples. Do not index or summarize another person's private notes without their permission.

## Acceptance criteria for implementation

- Codex and Claude packages use the same core skill instructions, template, reference notes, and safety boundaries.
- Setup states what QMD will index and what retrieved text may enter the host model context, and waits for the user's confirmation before making setup changes.
- A log can be skipped or edited, and no file is saved before the user sees and confirms the proposed entry.
- Reviews include coverage and dates, preserve missingness, and distinguish observations from hypotheses.
- Sparse records do not produce confident trend claims; no output diagnoses or recommends treatment.
- The user can edit or delete entries from the local journal.
- A report can be previewed and saved locally, with its date range, coverage, and source entries clearly identified.
- Formal assessment results remain attributed to their source; the plugin explains terms without replacing the clinician's interpretation.

## Decisions left to the builder

- Choose a practical way to keep the shared skill source synchronized across the two package layouts.
- Choose a minimal frontmatter schema and deterministic helper implementation that work on Windows and do not require a tracking database.
- Document exact installation and setup commands against the current Codex, Claude Code, and QMD formats.
- Keep the first release focused on local manual logging, insights, assessment, private reports, and general reference consultation; defer charts, reminders, automated imports, and sharing integrations.
