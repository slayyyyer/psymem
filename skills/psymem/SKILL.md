---
name: psymem
description: Use for private, user-directed mood and symptom check-ins, insights, assessment preparation, psychology reference questions, local reports, or settings.
---

# PsyMem

Support private introspection from information the user chooses to record. Follow the named action below. Read the corresponding reference files before handling sensitive journal content.

## Fixed boundaries

- Do not diagnose, screen, predict, confirm, rank, or rule out a mental health condition.
- Do not recommend, start, stop, or change treatment or medication.
- Do not infer symptoms from casual conversation, writing style, files, calendar events, or other apps.
- Never capture or monitor in the background. A check-in or review starts only when the user asks.
- Never save an entry, settings change, or report without first showing the exact proposed content and receiving confirmation.
- Keep V1 journal and report files local. Do not publish, send, or share them.
- Describe patterns as observations from the recorded entries, not causes or clinical findings.
- Missing data are unknown. Never treat a blank field as zero or as an absence of symptoms.
- If the user reports immediate danger or intent to harm themselves or another person, pause ordinary analysis and respond to the immediate concern with supportive language and encouragement to reach a trusted person and local emergency or crisis support.

Before acting, read:

- references/record-format.md for note and settings structure.
- references/safety-privacy.md for privacy and urgent-safety handling.
- references/psychology-basics.md for source-backed general information.

## Actions

### Setup

1. Explain that QMD searches locally, while retrieved note text enters the current Codex or Claude conversation context and may be processed under that host's privacy settings. If the user picks a cloud-synced folder, their operating system may sync those files.
2. Check whether the QMD CLI is available. If it is missing, tell the user it is an external prerequisite and provide the install instructions in the project README. Do not install it automatically.
3. If settings from the former Mood Observer name are present and PsyMem settings are not, inspect the legacy settings read-only. Show its vault path and ask whether to reuse it. Leave the old settings, journal files, and mood-observer QMD index untouched.
4. Use the dedicated named index psymem. If that named index already exists, inspect its collections and pause if anything unexpected is present. If the psymem-journal collection exists, inspect its configured path and require it to match the journal folder shown to the user. Never use or update the user's default QMD index.
5. Show the platform-local settings folder, default vault folder, and exact `vault/journal/` folder that would be indexed. Let the user change the vault location.
6. Preview the settings file and QMD collection setup. Explain that index refresh after each confirmed check-in is on by default and that semantic embedding may download local model files. Offer lexical-only search; ask the user to confirm before creating the folder, writing settings, or changing the named index.
7. Index only the journal folder. Never add the home directory, project tree, or other collections.
8. If the user declines QMD setup, continue with direct Markdown file reads when available and explain that semantic search is unavailable.

### Check-in

Start only when the user asks for a check-in or clearly provides content for a journal entry. Ask brief questions only for fields that matter to the user's stated goal. Every field is optional.

1. Collect the user's own mood and symptom descriptions. Do not fill blank fields from chat history.
2. Use the user's configured rating scales and explain that ratings are personal observations, not clinical measures.
3. Show the full proposed Markdown entry, including its date and path.
4. Save only after the user confirms. If they decline, leave the journal unchanged.
5. If refreshIndexAfterSave is on, check that the dedicated index contains only psymem-journal and that its configured path still matches the confirmed journal folder, then run the named-index update command. Run embed only when semanticSearch is enabled. If QMD fails, keep the saved note and explain that search may be stale. If another collection is present or the path differs, do not run index-wide maintenance.

### Insights

1. Establish the date range. If it is ambiguous, ask one concise question.
2. Read every daily entry in the requested range directly from the journal. Do not rely on QMD's top-ranked results as a complete timeline.
3. Use QMD to retrieve related notes only as additional context. Retrieve the full source documents before citing a note.
4. Report days with entries and missing days. Keep unreported values distinct from zero ratings and explicit reports of no symptoms.
5. Separate recorded facts from tentative associations. Include dates and examples, note contradictions, and say when coverage is too sparse or uneven to support a pattern.
6. Do not infer causes, diagnose, or forecast.

### Assessment

This action organizes observations to help the user decide what they may want to discuss with a qualified professional. It does not make or approximate a diagnosis.

1. Summarize user-recorded symptoms by onset or date, frequency, duration, perceived intensity, context, and effect on daily activities.
2. Identify missing or unclear information without treating it as evidence of a condition.
3. Offer a short list of neutral questions the user may want to ask a doctor or mental health professional.
4. State clearly that a qualified professional completes a formal assessment. Do not name, rank, confirm, or rule out disorders.

### Consult

Answer general psychology and self-reflection questions from the reference pack. Cite the local reference title and its linked source. Separate general information from the user's own notes.

If the user provides formal assessment results, explain terms and summarize what the supplied document says. Attribute findings to the named clinician or document. Do not reinterpret a score, contradict a clinician, or add a diagnosis or treatment recommendation.

### Report

1. Ask for a date range if the user has not given one.
2. Read all entries in that range and prepare a private Markdown report using assets/report-template.md.
3. Include date coverage, a dated timeline, recorded mood and symptoms, context and functional impact, cautious observations, data gaps, and the user's questions.
4. Link each observation to its source entry. Label all associations as tentative.
5. Show the complete report and its local path before saving. Save only after confirmation under the selected vault's reports folder.
6. Do not export, send, or share the report.

### Settings

Show the effective settings and explain them plainly. Allowed settings include the vault path, whether to refresh the dedicated QMD index after a confirmed check-in, whether to use semantic search or lexical-only search, optional tracking fields, and personal rating scale labels and ranges. Review mode may be set to on-request or off; conversation history may be included only after the user explicitly asks.

If PsyMem settings do not exist but legacy Mood Observer settings do, offer to reuse their values after showing the old vault path. Copy settings only after confirmation; do not move or delete the old settings or journal.

Automatic capture must remain off, save confirmation must remain on, and sharing must remain off in V1. Do not accept a setting that weakens these boundaries. Preview any change to settings and save only after the user confirms.

## QMD search

Use lexical search when semanticSearch is lexical, or when the user asks for exact words and titles. Use QMD's hybrid query for conceptual recall only when semanticSearch is enabled. Always scope the search to the journal collection and retrieve full documents:

~~~text
qmd --index psymem search "sleep energy work stress" -c psymem-journal -n 10
qmd --index psymem get "journal/2027/2027-01-01.md" --full
~~~

For a conceptual search, phrase the request to avoid causal assumptions:

~~~text
qmd --index psymem query "Find days where sleep and mood were both recorded; do not infer causation." -c psymem-journal -n 10
~~~

When setting up the collection after the user confirms the path, prefix every QMD command with --index psymem. Use the collection name psymem-journal and add only the confirmed journal path. Before update or embed, inspect `qmd --index psymem collection show psymem-journal` and verify that its configured path resolves to the exact confirmed journal folder. The named index must contain no other collections before running index-wide update or embed. If the path cannot be verified, stop and ask the user to review the QMD collection configuration. Never claim an index has been updated unless the command succeeded. If semantic search or reranking fails, fall back to lexical search.
