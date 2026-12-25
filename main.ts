// The Funniest One-Line Excuse Your Toaster Gave for Burning
// Your Breakfast — make.fun entry, written to entry.txt.
//
// Rewritten after the competition opened (2026-12-25 16:05
// Asia/Taipei) for the toaster-excuse-2 repository. The toaster
// is not apologising; it is presenting evidence. Its owner
// cranked the dial to 6, dropped in a frozen bagel, and left
// for a shower, so the cremation was on the schedule the owner
// wrote — and the smoke alarm was simply the timer that
// announced breakfast was done. Before anything is written the
// line is checked against the brief: one line, one sentence,
// first person, with the setting, the abandonment, and the
// alarm all named.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The excuse is structured as a courtroom defence. Three pieces
// of evidence arrive in escalating order — the dial setting,
// the frozen bagel, the shower — and then the verdict lands:
// "cremated what you scheduled" turns the burning into an
// appointment the owner made, and the smoke alarm doubling as
// a timer is the detail anyone who has set off a kitchen alarm
// at breakfast recognises instantly.
const LINE =
  "In my defense, you cranked me to 6, dropped in a frozen " +
  "bagel, and left for a shower — I just cremated what you " +
  "scheduled and set the smoke alarm as your timer.";

const MAX_CHARS = 200;
const MAX_SENTENCES = 1;

// Each rule states one requirement from the brief, so a failure
// message reads like the charge sheet the toaster is answering.
interface BriefRule {
  holds: (text: string) => boolean;
  charge: string;
}

const BRIEF: BriefRule[] = [
  { holds: (t) => t.length > 0, charge: "the line is empty" },
  {
    holds: (t) => t.length <= MAX_CHARS,
    charge: `over ${MAX_CHARS} characters`,
  },
  { holds: (t) => !/[\r\n]/.test(t), charge: "must be one line" },
  { holds: (t) => t.trim() === t, charge: "no surrounding whitespace" },
  {
    holds: (t) => t.startsWith("In my defense"),
    charge: "the toaster pleads its case first",
  },
  {
    holds: (t) => /\bI\b/.test(t) && /\bme\b/.test(t),
    charge: "must be the toaster speaking in first person",
  },
  {
    holds: (t) => t.includes("cranked me to 6"),
    charge: "the evidence needs the dial setting",
  },
  {
    holds: (t) => t.toLowerCase().includes("frozen bagel"),
    charge: "the evidence needs what went in frozen",
  },
  {
    holds: (t) => t.toLowerCase().includes("shower"),
    charge: "the evidence needs the abandonment",
  },
  {
    holds: (t) => t.toLowerCase().includes("cremated"),
    charge: "the verdict must admit what happened to breakfast",
  },
  {
    holds: (t) => t.toLowerCase().includes("smoke alarm"),
    charge: "the punchline needs its timer",
  },
  {
    holds: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length <=
      MAX_SENTENCES,
    charge: `one line, at most ${MAX_SENTENCES} sentence`,
  },
];

function checkBrief(text: string): void {
  const charges = BRIEF.filter((rule) => !rule.holds(text)).map(
    (rule) => rule.charge,
  );
  if (charges.length > 0) {
    throw new Error(`toaster-excuse-2 entry rejected: ${charges.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`toaster-excuse-2: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
// Case closed: the dial, the bagel, and the shower did it.
