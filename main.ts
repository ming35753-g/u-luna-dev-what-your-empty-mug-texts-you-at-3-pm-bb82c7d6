// What Your Empty Mug Texts You at 3 PM
//
// Drafts considered (all first-person, from the empty mug, at 3 PM,
// begging for a refill, inside the 160-character cap):
//  1. It's 3pm. I've been empty since lunch and you're reading the same
//     email for the fourth time. Refill me, or we both know how this
//     meeting ends.
//  2. hi. it's your mug. i'm empty, it's 3pm, and you've just typed
//     'per my last email' with your whole chest. coffee. now.
//  3. 3pm check-in: I'm dry, you're blinking at a spreadsheet like it
//     owes you money. Refill me and we'll pretend this is productivity.
//  4. you up? it's 3pm, i'm empty, and that cold sip you keep checking
//     for isn't coming back. refill me.
//  5. Breaking: local mug still empty at 3pm. Owner seen yawning into
//     a meeting. Authorities recommend immediate refill.
//  6. I'm empty, it's 3pm, and your 'quick question' face is loading.
//     Fill me up before you agree to something.
//  7. psst. 3pm. I'm empty and you've started nodding at people who
//     aren't talking. Coffee run. I'll hold your dignity here.
//  8. It's 3pm. I have nothing left to give, and frankly neither do
//     you. Refill me and we'll fake the rest of today together.
//  9. hey. empty mug, 3pm, your eyes just closed during your own
//     sentence. refill me before HR notices either of us.
// 10. It's 3pm and I'm empty. This is your annual reminder that I do
//     90% of your personality before noon. Refill me.
//
// Winner: #10's angle, refined twice. First pass tightened it to
// "It's 3pm, I'm empty, and I carry 90% of your personality before
// noon. Refill me before people meet the other 10%." Second pass put
// it in texting voice (lowercase, "hey,") and swapped "people" for
// "anyone" so the payoff lands harder on the final "10%".

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const message =
  "hey, it's 3pm and i'm empty. i carry 90% of your personality before noon — refill me before anyone meets the other 10%.";

if (message.length < 1 || message.length > 160) {
  throw new Error(`entry must be 1-160 characters, got ${message.length}`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), message, "utf8");
console.log(message);
