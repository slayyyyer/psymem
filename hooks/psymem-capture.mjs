import fs from "node:fs";
import os from "node:os";
import path from "node:path";

function settingsPath() {
  if (process.platform === "win32") {
    const local = process.env.LOCALAPPDATA || path.join(os.homedir(), "AppData", "Local");
    return path.join(local, "PsyMem", "settings.json");
  }
  if (process.platform === "darwin") {
    return path.join(os.homedir(), "Library", "Application Support", "PsyMem", "settings.json");
  }
  const data = process.env.XDG_DATA_HOME || path.join(os.homedir(), ".local", "share");
  return path.join(data, "psymem", "settings.json");
}

function localDate() {
  const parts = new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return `${values.year}-${values.month}-${values.day}`;
}

let settings;
try {
  settings = JSON.parse(fs.readFileSync(settingsPath(), "utf8"));
} catch {
  process.exit(0);
}

const captureMode = settings.captureMode ?? (settings.automaticCapture === true ? "conversation" : "on-request");
if (captureMode !== "conversation") process.exit(0);

const saveMode = settings.saveMode ?? (settings.confirmBeforeSave === false ? "automatic" : "confirm");
const mode = saveMode === "automatic" ? "automatic" : "confirm";
const context = [
  "PsyMem conversation capture is enabled for this Codex turn.",
  `Current local date: ${localDate()}. Save mode: ${mode}.`,
  "Consider only the current user message. Capture only clear, direct first-person reports from the user about their own mood, symptoms, energy, sleep, daily impact, or context they explicitly want remembered.",
  "Do not inspect prior turns, transcripts, files, or other apps. Do not infer from tone, casual wording, questions, hypotheticals, quotations, or reports about other people. If there is no clear direct self-report, do nothing.",
  "For a qualifying report, preserve only details the user explicitly stated and omit unreported fields. Do not ask follow-up questions in conversation capture mode.",
  mode === "automatic"
    ? "Save the direct self-report to the configured local daily journal without asking for a second confirmation, then briefly tell the user it was added."
    : "Prepare the exact proposed daily entry and path, show it to the user, and save only after they confirm.",
  "After a save, follow PsyMem's dedicated-index path and collection checks before refreshing QMD. Never send journal text to external services.",
].join(" ");

process.stdout.write(`${JSON.stringify({
  hookSpecificOutput: {
    hookEventName: "UserPromptSubmit",
    additionalContext: context,
  },
})}\n`);
