/**
 * CVFC transactional email templates. Each returns { subject, html }. Dynamic
 * values are escaped inside the helpers — pass raw strings.
 */

import { siteConfig } from "@/lib/site-config";

import { BRAND, emailButton, emailShell, esc, FONT, infoRow } from "./shell";

/** "+1-619-500-3620" as "(619) 500-3620". */
const phoneText = (e164: string) =>
  e164.replace(/^\+1-?(\d{3})-?(\d{3})-?(\d{4})$/, "($1) $2-$3");

export type ParentEmailData = {
  parentName: string;
  /** Child's first name — used in the warm, personal greeting. */
  playerFirstName: string;
  /** Optional feedback URL; the "Share your experience" line is omitted if absent. */
  feedbackUrl?: string;
  /** Sign-off name. Defaults to the Academy Director. */
  signerName?: string;
  /** Sign-off role. Defaults to "Academy Director". */
  signerTitle?: string;
};

export type CoachEmailData = {
  coachName?: string;
  playerName: string;
  birthYear: string | number;
  birthMonth?: string;
  gender: string;
  goalkeeper?: boolean | string;
  priorLeagueLevel?: string;
  parentName: string;
  parentEmail: string;
  parentPhone?: string;
};

export type RenderedEmail = { subject: string; html: string };

function heading(text: string): string {
  return `<h1 style="margin:0 0 16px;font-family:${FONT};font-size:23px;line-height:1.25;color:${BRAND.midnight};font-weight:700;letter-spacing:-0.01em;">${esc(text)}</h1>`;
}

/** Paragraph wrapper. Body may contain trusted inline markup (already escaped). */
function p(bodyHtml: string): string {
  return `<p style="margin:0 0 16px;">${bodyHtml}</p>`;
}

/** Parent thank-you — warm, family-first. */
export function parentThankYouEmail(data: ParentEmailData): RenderedEmail {
  const name = esc(data.playerFirstName);
  const signerName = esc(data.signerName ?? "J. Hector Diaz");
  const signerTitle = esc(data.signerTitle ?? "Academy Director");
  const feedbackLine = data.feedbackUrl
    ? p(
        `If you have a minute, we'd love to hear how your experience has been so far — <a href="${esc(data.feedbackUrl)}" target="_blank" style="color:${BRAND.gold};font-weight:bold;text-decoration:underline;">Share your experience</a>.`,
      )
    : "";
  const body = `
        ${heading("Welcome to the CVFC family")}
        ${p(`Hi ${esc(data.parentName)},`)}
        ${p(`Thank you for choosing Chula Vista FC for <strong>${name}</strong> — we're glad your family is here.`)}
        ${p(`What happens next: one of our coaches will reach out about ${name}'s evaluation within 48 hours, so keep an eye on your email and phone.`)}
        ${feedbackLine}
        ${p(`Welcome to the CVFC family,`)}
        ${p(`<strong>${signerName}</strong><br/>${signerTitle}, Chula Vista FC`)}`;

  return {
    subject: "Welcome to Chula Vista FC",
    html: emailShell({
      previewText: "We're glad your family is here — here's what happens next.",
      bodyHtml: body,
    }),
  };
}

/** Coach notification — internal; player + parent contact for the evaluator. */
export function coachNotificationEmail(data: CoachEmailData): RenderedEmail {
  const name = esc(data.playerName);
  const gk =
    typeof data.goalkeeper === "boolean"
      ? data.goalkeeper
        ? "Yes"
        : "No"
      : data.goalkeeper || "—";

  const body = `
        ${heading("New evaluation request")}
        ${p(`Hi ${esc(data.coachName || "Coach")},`)}
        ${p(`A new player requested an evaluation through the website and has been assigned to you. Here are their details:`)}
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px;">
          ${infoRow("Player", String(data.playerName))}
          ${infoRow("Birth year", String(data.birthYear))}
          ${infoRow("Birth month", data.birthMonth || "—")}
          ${infoRow("Gender", data.gender)}
          ${infoRow("Goalkeeper", String(gk))}
          ${data.priorLeagueLevel ? infoRow("Prior league / level", data.priorLeagueLevel) : ""}
          ${infoRow("Parent / guardian", data.parentName)}
          ${infoRow("Email", data.parentEmail)}
          ${infoRow("Phone", data.parentPhone || "—")}
        </table>
        ${p(`Please reach out to the family to schedule ${name}'s evaluation.`)}`;

  return {
    subject: `New evaluation request — ${data.playerName} (${data.birthYear})`,
    html: emailShell({
      previewText: `${data.playerName} just requested an evaluation and may be in your group.`,
      bodyHtml: body,
    }),
  };
}

export type TryoutEmailData = {
  playerName: string;
  playerFirstName: string;
  /** "Girls" or "Boys". */
  player: string;
  ageGroup: string;
  /** One line per tryout day: "Monday, December 7, 5:30 – 6:30 PM". */
  when: string[];
  /** "Victory Christian Academy, 810 Buena Vista Way, …" */
  location: string;
};

export type TryoutParentEmailData = TryoutEmailData & {
  parentName: string;
  /** What to bring: "A water bottle", "Shin guards". */
  bring: string[];
};

/** A short list, email-safe: list markup with inline spacing. */
function list(items: string[]): string {
  return `<ul style="margin:0 0 16px;padding-left:20px;">${items
    .map((item) => `<li style="margin:0 0 6px;">${esc(item)}</li>`)
    .join("")}</ul>`;
}

export type TryoutCoachEmailData = TryoutEmailData & {
  coachName?: string;
  birthDate: string;
  experience?: string;
  notes?: string;
  parentName: string;
  parentEmail: string;
  parentPhone?: string;
};

/** The tryout's when and where, shared by the parent and coach emails. */
function tryoutRows(data: TryoutEmailData): string {
  return `
          ${infoRow("Player", data.playerName)}
          ${infoRow("Tryout", `${data.player} · ${data.ageGroup}`)}
          ${data.when.map((line, i) => infoRow(i ? "" : "When", line)).join("")}
          ${infoRow("Where", data.location)}`;
}

/** Parent confirmation for the younger-player tryouts. */
export function tryoutParentEmail(data: TryoutParentEmailData): RenderedEmail {
  const name = esc(data.playerFirstName);
  const body = `
        ${heading(`${data.playerFirstName} is signed up for tryouts`)}
        ${p(`Hi ${esc(data.parentName)},`)}
        ${p(`Thank you for signing <strong>${name}</strong> up for Chula Vista FC tryouts. Here are the details:`)}
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px;">
          ${tryoutRows(data)}
        </table>
        ${
          data.bring.length
            ? `${p(`<strong>Please don't forget to bring:</strong>`)}${list(data.bring)}`
            : ""
        }
        ${p(`Questions, or a change of plans?<br/>Email us at <a href="mailto:${esc(siteConfig.contact.email)}" style="color:${BRAND.gold};font-weight:bold;">${esc(siteConfig.contact.email)}</a> or call <a href="tel:${esc(siteConfig.contact.phone)}" style="color:${BRAND.gold};font-weight:bold;">${esc(phoneText(siteConfig.contact.phone))}</a>.`)}
        ${p(`We can't wait to meet ${name},`)}
        ${p(`<strong>J. Hector Diaz</strong><br/>Academy Director, Chula Vista FC`)}`;

  return {
    subject: `${data.playerFirstName} is signed up for CVFC tryouts`,
    html: emailShell({
      previewText: `${data.player} ${data.ageGroup} tryouts. Here are the details.`,
      bodyHtml: body,
      reason: "signed up for tryouts",
    }),
  };
}

/** Where families finish tryout registration. */
export const PLAYMETRICS_TRYOUTS_URL =
  "https://app.playmetrics.com/signup?clubToken=TG9naW4tQ2x1Yi52MS02OC0xODAxMjk1MTAyfE5HR3hZYVZ3dzlwZ3MwZ1BKREQxZ2RWcnZpZTJPR3RQRzRHSjJONFhRVlU9&program_id=135018";

/** A small email table: a header row, then one row per entry. */
function grid(head: string[], rows: string[][]): string {
  const cell = (v: string, th = false) =>
    `<td style="padding:8px 10px;font-family:${FONT};font-size:14px;${th ? `background:${BRAND.midnight};color:#ffffff;font-weight:bold;` : `color:${BRAND.midnight};border-bottom:1px solid #ece8da;`}">${esc(v)}</td>`;
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px;border-collapse:collapse;">
          <tr>${head.map((h) => cell(h, true)).join("")}</tr>
          ${rows.map((r) => `<tr>${r.map((v) => cell(v)).join("")}</tr>`).join("")}
        </table>`;
}

function subhead(text: string): string {
  return `<h2 style="margin:20px 0 8px;font-family:${FONT};font-size:17px;color:${BRAND.midnight};">${esc(text)}</h2>`;
}

/** Hector's registration information (Dec 1, 2026): sent after the signup
 *  confirmation, and once to every family already on the board. */
export function tryoutRegistrationInfoEmail(data: {
  parentName?: string;
}): RenderedEmail {
  const contact = esc(siteConfig.contact.email);
  const link = `<a href="mailto:${contact}" style="color:${BRAND.gold};font-weight:bold;">${contact}</a>`;
  const body = `
        ${heading("Chula Vista FC Youth Tryouts 2027")}
        ${p(`<strong>U06–U09 | Boys &amp; Girls | Registration Information</strong>`)}
        ${data.parentName ? p(`Hi ${esc(data.parentName)},`) : ""}
        ${p("Thank you for starting your registration for Chula Vista FC Tryouts. Please finish your registration now so check-in on tryout day goes faster.")}
        ${emailButton(PLAYMETRICS_TRYOUTS_URL, "Complete registration (PlayMetrics)")}
        ${subhead("Location")}
        ${p(`<strong>Victory Christian Academy, DV7 Field</strong><br/>810 Buena Vista Way, Chula Vista, CA 91910`)}
        ${subhead("Schedule")}
        ${grid(
          ["Day", "Group", "Arrival", "Start"],
          [
            ["Monday, December 7", "Girls", "5:10 PM", "5:30 PM"],
            ["Tuesday, December 8", "Boys", "6:20 PM", "6:45 PM"],
            ["Wednesday, December 9", "Boys", "5:10 PM", "5:30 PM"],
          ],
        )}
        ${subhead("Age Groups (Boys & Girls)")}
        ${grid(
          ["Age Group", "Birth Dates"],
          [
            ["U06 & U07", "Aug 1, 2020 – Jul 31, 2022"],
            ["U08", "Aug 1, 2019 – Jul 31, 2020"],
            ["U09", "Aug 1, 2018 – Jul 31, 2019"],
          ],
        )}
        ${subhead("Attire & Weather")}
        ${p(`<strong>Wear:</strong> White shirt, dark bottoms, dark socks. <strong>Tryouts are rain or shine.</strong>`)}
        ${subhead("How to Complete Registration")}
        ${p(`You need a <strong>PlayMetrics account</strong> to complete registration.`)}
        <ol style="margin:0 0 16px;padding-left:20px;font-family:${FONT};font-size:15px;color:${BRAND.midnight};">
          <li style="margin:0 0 6px;">Click the registration link and create a PlayMetrics account, or log in if you already have one.</li>
          <li style="margin:0 0 6px;">Add your player to your profile.</li>
          <li style="margin:0 0 6px;">Enter your player's <strong>correct date of birth</strong> so they're placed in the right age group.</li>
          <li style="margin:0 0 6px;">Choose the tryout for your player's age group and submit.</li>
        </ol>
        ${subhead("Need Help?")}
        ${p(`If you can't finish registering before tryout day, our staff can help you complete it through your PlayMetrics account at check-in. This slows down check-in for everyone, so please <strong>arrive extra early</strong> if you need help.`)}
        ${subhead("Coming Later This Season")}
        ${p(`Tryouts for the middle age groups are in <strong>February</strong>, and tryouts for the older age groups are in <strong>April</strong>.`)}
        ${p(`If you have any questions, reply to this email or contact us at ${link}.`)}
        ${p(`Best regards,<br/><strong>Chula Vista FC Staff Administration</strong>`)}`;

  return {
    subject: "Chula Vista FC Youth Tryouts 2027: Registration Information",
    html: emailShell({
      previewText:
        "Please finish your registration now so check-in on tryout day goes faster.",
      bodyHtml: body,
      reason: "signed up for tryouts",
    }),
  };
}

/** Coach email: sent when a coach is assigned the player on CVFC Tryouts. */
export function tryoutCoachEmail(data: TryoutCoachEmailData): RenderedEmail {
  const body = `
        ${heading("A player for your tryout")}
        ${p(`Hi ${esc(data.coachName || "Coach")},`)}
        ${p(`You've been assigned a player for the younger-player tryouts. Here are their details:`)}
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 20px;">
          ${tryoutRows(data)}
          ${infoRow("Date of birth", data.birthDate)}
          ${infoRow("Experience", data.experience || "—")}
          ${data.notes ? infoRow("From the parent", data.notes) : ""}
          ${infoRow("Parent / guardian", data.parentName)}
          ${infoRow("Email", data.parentEmail)}
          ${infoRow("Phone", data.parentPhone || "—")}
        </table>
        ${p(`Please reach out to the family before tryouts.`)}`;

  return {
    subject: `Tryout player: ${data.playerName} (${data.player} ${data.ageGroup})`,
    html: emailShell({
      previewText: `${data.playerName} is in your ${data.player} ${data.ageGroup} tryout.`,
      bodyHtml: body,
      reason: "coach",
    }),
  };
}
