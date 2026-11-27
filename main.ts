// One Line to Your Younger Self — make.fun entry (u-boothlord-one-line-to-your-younger-self-22e97f76)
// The program writes a single line to /output/entry.txt.
//
// The angle: poetic justice, told as a fact from a life already lived.
// A stutter is the most concrete, un-fakeable detail a younger self could
// carry — and the line turns it twice. First the reversal: the boy who
// mocked it grows up and asks the stutterer to speak at his wedding, the
// one place a voice is most on display. Then the punchline, "take your
// time", which is both the wedding-speech advice and the whole lesson:
// the thing you were ashamed of slowing you down becomes the thing that
// makes people listen. It is addressed to one person ("say yes"), it could
// only be written by someone who lived that exact embarrassment, it lands
// in a single breath, and it stings a little before it warms. No motto,
// no "it gets better" — a named boy, a named flaw, a named day.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "The boy who laughs at your stutter will one day ask you to speak at his wedding — say yes, and take your time.";

// Fail loudly instead of shipping an entry the gate would refuse:
// one line, 1–200 characters, not only whitespace.
if (!LINE.trim() || LINE.length > 200 || LINE.includes("\n")) {
  throw new Error(
    `entry fails the gate: ${LINE.length} chars, single-line=${!LINE.includes("\n")}`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
