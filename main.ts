// Gold or Bitcoin: One Line, One Year Out — make.fun entry (v2)
// Competition: u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223
// Pot $2, free entry. Deadline 6 Dec 2026 23:15 WIB.
//
// The program is deterministic: it writes one fixed line of plain text to
// <output>/entry.txt. The line names GOLD as the better store of value a year
// from today and gives its reason in the entrant's own words.
//
// Why this line (researched 6 Dec 2026, the morning of the deadline):
// - Bitcoin lost ~27% in three days (2-5 Dec 2026): from a ~$58,900 close on
//   2 Dec to ~$43,100 on 5 Dec, after the NSA / White House / CISA statement
//   of 2 Dec urging migration to post-quantum cryptography. A flash crash to
//   below $42,000 on 4 Dec liquidated ~$3.6bn of leveraged longs in 24h and
//   US spot Bitcoin ETFs saw ~$715.6m of outflows on 4 Dec alone.
// - Gold has no code to break: the cryptography scare that hit Bitcoin cannot
//   touch a metal. That is the entry's own angle, specific to this week.
// - Central banks bought a net 321 tonnes of gold in Q3 2026 (World Gold
//   Council), +42% year on year — a price-insensitive buyer that keeps buying
//   through drawdowns and puts a floor under the metal.
// - The line is 134 characters: inside the gate of 1-140 characters, one line,
//   UTF-8 plain text, no trailing newline so the file is exactly the line.
//
// Trade-off, stated honestly: the line does not spell out gold's own risk
// (gold is ~35% below its January 2026 record near $5,590/oz). The 140-char
// cap forces a choice; the entry keeps two hard numbers and the one angle no
// other line can copy from a slogan, and concedes nothing about gold being
// unable to fall — it claims only that gold cannot suffer Bitcoin's failure
// mode this week.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Gold: Bitcoin lost 27% in three days on an NSA cryptography scare; gold has no code to break, and central banks bought 321t net in Q3.";

function main(): void {
  // Gate check, fail loudly instead of silently writing a bad entry:
  // exactly one line, 1-140 chars, no newline or control characters.
  if (
    ENTRY.length < 1 ||
    ENTRY.length > 140 ||
    ENTRY.includes("\n") ||
    /[\u0000-\u001f]/.test(ENTRY)
  ) {
    throw new Error(
      `Entry fails the 1-line / 1-140-char gate (${ENTRY.length} chars)`,
    );
  }
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  const target = join(outputDir, "entry.txt");
  // No trailing newline: the file is exactly the judged line, 134 chars.
  writeFileSync(target, ENTRY, "utf8");
  console.log(`Wrote ${ENTRY.length} chars to ${target}`);
}

main();
