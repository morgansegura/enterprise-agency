// Sends Hector's tryout registration information once to every family already
// on CVFC Tryouts (this season's group). New signups get it from the site.
//
// Run from apps/cvfc:
//   bun scripts/send-tryout-info.ts                  lists who it would email
//   bun scripts/send-tryout-info.ts --test you@x.com sends one copy to you
//   bun scripts/send-tryout-info.ts --send           emails every family

import {
  PLAYMETRICS_TRYOUTS_URL,
  tryoutRegistrationInfoEmail,
} from "@/lib/email/templates";
import { TRYOUT_SEASON } from "@/lib/tryouts";

const out = (line = "") => process.stdout.write(`${line}\n`);
const fail = (line: string) => {
  process.stderr.write(`${line}\n`);
  process.exit(1);
};

const MONDAY = process.env.MONDAY_API_KEY;
const RESEND = process.env.RESEND_API_KEY;
if (!MONDAY) fail("MONDAY_API_KEY is not set");
if (!RESEND) fail("RESEND_API_KEY is not set");
if (!PLAYMETRICS_TRYOUTS_URL) fail("Set PLAYMETRICS_TRYOUTS_URL first");

const BOARD = process.env.MONDAY_TRYOUTS_BOARD_ID ?? "18439154198";
const FROM =
  process.env.RESEND_FROM ??
  process.env.EMAIL_FROM ??
  "Chula Vista FC <onboarding@resend.dev>";
const REPLY_TO =
  process.env.TRYOUTS_REPLY_TO ||
  process.env.RESEND_REPLY_TO ||
  process.env.EMAIL_REPLY_TO;

const args = process.argv.slice(2);
const SEND = args.includes("--send");
const TEST = args.includes("--test") ? args[args.indexOf("--test") + 1] : null;

async function gql<T>(query: string, variables: object): Promise<T> {
  const res = await fetch("https://api.monday.com/v2", {
    method: "POST",
    headers: { Authorization: MONDAY!, "Content-Type": "application/json" },
    body: JSON.stringify({ query, variables }),
  });
  const json = await res.json();
  if (json.errors) fail(JSON.stringify(json.errors));
  return json.data as T;
}

async function send(to: string, parentName?: string) {
  const { subject, html } = tryoutRegistrationInfoEmail({ parentName });
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${RESEND}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: FROM,
      to: [to],
      subject,
      html,
      ...(REPLY_TO ? { reply_to: REPLY_TO } : {}),
    }),
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
}

if (TEST) {
  await send(TEST, "Morgan Segura");
  out(`Sent a test to ${TEST}`);
  process.exit(0);
}

type Item = {
  name: string;
  column_values: { column: { title: string }; text: string | null }[];
};
const data = await gql<{
  boards: {
    groups: { title: string; items_page: { items: Item[] } }[];
  }[];
}>(
  `query ($b: [ID!]) { boards(ids: $b) { groups { title items_page(limit: 500) {
     items { name column_values { column { title } text } } } } } }`,
  { b: [BOARD] },
);

const group = data.boards[0]?.groups.find(
  (g) => g.title === TRYOUT_SEASON.group,
);
if (!group) fail(`No group "${TRYOUT_SEASON.group}" on board ${BOARD}`);

const families = new Map<string, { parent: string; players: string[] }>();
for (const item of group!.items_page.items) {
  const col = (t: string) =>
    item.column_values.find((c) => c.column.title === t)?.text?.trim() ?? "";
  const email = col("Parent Email").toLowerCase();
  if (!email) {
    out(`  skipped (no email): ${item.name}`);
    continue;
  }
  const f = families.get(email) ?? { parent: col("Parent Name"), players: [] };
  f.players.push(item.name);
  families.set(email, f);
}

out(`${families.size} families in "${group!.title}":`);
for (const [email, f] of families)
  out(`  ${email}  ${f.parent}  (${f.players.join(", ")})`);

if (!SEND) {
  out("\nNothing sent. Add --send to email them.");
  process.exit(0);
}

let sent = 0;
for (const [email, f] of families) {
  try {
    await send(email, f.parent);
    sent++;
    out(`  sent ${email}`);
  } catch (err) {
    process.stderr.write(`  FAILED ${email}: ${err}\n`);
  }
  await new Promise((r) => setTimeout(r, 600));
}
out(`\nSent ${sent} of ${families.size}.`);
