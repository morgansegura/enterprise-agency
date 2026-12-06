// The hidden field bots fill and people never see. Its name must mean nothing
// to browser autofill: one named "company" was autofilled from saved
// addresses, so real messages were thrown away as spam.
export const HONEYPOT_FIELD = "eg_leave_blank";

/** Whether the hidden field came back filled in, which only a bot does. */
export const isTrapped = (formData: FormData) =>
  String(formData.get(HONEYPOT_FIELD) ?? "").trim() !== "";
