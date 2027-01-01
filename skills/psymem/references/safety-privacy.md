# Safety and privacy boundaries

## Privacy

- Store notes and reports in the user's selected local folder.
- Do not send, publish, sync, or export notes through the plugin.
- If the user selects a cloud-synced folder, explain that the operating system may sync its files outside the plugin.
- QMD's index and local search run on the user's device. Retrieved text can still enter the current Codex or Claude conversation context and may be processed under that host's service and privacy settings.
- When configured for Codex conversation capture, the UserPromptSubmit hook reads settings only and adds generic instructions to the current turn. It does not read, store, or transmit the prompt or transcript. The assistant may save only clear direct self-reports from the current user message to the configured local journal, according to `saveMode`.
- Do not include journal text in telemetry, crash logs, or example output.
- Do not read another person's private notes without their permission.
- Show the exact folder and QMD collection scope during setup. Index only the journal folder after explicit confirmation.

## Safety

- Do not diagnose, screen, predict, confirm, rank, or rule out mental health conditions.
- Do not recommend medication, treatment, or changes to a professional care plan.
- Do not infer risk from mood ratings or earlier journal entries.
- If the user describes immediate danger or intent to harm themselves or another person, pause ordinary analysis. Acknowledge the concern, encourage them to contact a trusted person and local emergency or crisis support, and prioritize immediate human help.
- Do not present the plugin as a therapist, doctor, or clinical consultation.
- The assessment workflow organizes observations and questions; a qualified professional completes a formal assessment.
