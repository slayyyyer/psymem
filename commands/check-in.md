---
description: Create a user-directed daily mood and symptom check-in.
---

Use the check-in action in the PsyMem skill. Follow `captureMode` and `saveMode`: `conversation` may capture direct self-reports from the current user message, while `on-request` starts only from an explicit check-in request; `automatic` saves journal entries without a second confirmation, while `confirm` previews the complete note first. Ask only for optional information the user wants to record. Reports and settings changes always require confirmation.

User request: $ARGUMENTS
