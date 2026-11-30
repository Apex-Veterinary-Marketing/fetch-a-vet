// Per-client Gravity Forms EMBED SNIPPETS — added 2026-09-21 (audit item
// A1). GravityFormEmbed.astro (§6, §8 of Skeleton-Build-Spec.md) was a
// static placeholder in all 6 places it's used, with no mechanism for a
// client's real form to appear at all.
//
// STAGE 1 (this file): a plain <iframe> pointing at a minimal WordPress
// page that hosts the real form (its shortcode rendered on the WP side,
// where shortcodes actually work) — confirmed as the mechanism for now.
// NOT a raw WordPress shortcode pasted directly: `[gravityform id="1"]`
// (what you'd copy straight out of the GF admin) only renders inside
// WordPress's own PHP pipeline and does nothing on a static Astro site —
// GravityFormEmbed detects that specific mistake and warns instead of
// silently showing broken bracket text.
//
// STAGE 2 (confirmed direction, not yet built): a native Astro-built form
// UI posting straight to the Gravity Forms REST API instead of an iframe —
// matches the client's design exactly instead of inheriting GF's own field
// styling. Tracked in Ideas.md idea #2 (needs a server-side proxy for the
// API consumer key/secret — idea #1's Cloudflare Worker is the natural fit
// — plus real per-client field-mapping work). Do that as its own build, not
// a silent replacement of this file's mechanism.
//
// This component also tolerates a JS-widget <script>-loader snippet, if a
// specific client's setup ever needs one instead of a plain iframe — a
// browser never executes a <script> tag that arrives via innerHTML/
// set:html, only ones created via the DOM API, so GravityFormEmbed
// re-creates and re-runs any script tags it finds. A no-op for the normal
// iframe case; there for the exception, not the rule.
//
// If a client's GF form has reCAPTCHA enabled, it's already part of the
// form itself (GF's own reCAPTCHA field) — it ships for free inside
// whatever snippet is pasted here, nothing extra to wire up in Skeleton for
// that case. (A separate, NOT-Gravity-Forms reCAPTCHA v3 Cloudflare Worker
// for fully custom one-off forms is a different, parked idea — see
// Ideas.md #1 — this file isn't that.)
//
// Key = the same `formId` string each <GravityFormEmbed formId="..."> call
// already uses. Current call sites (Skeleton-Build-Spec.md §8):
//   contact                 — /contact-us
//   appointment-request     — /appointment-request
//   general-information-request — /general-information-request
//   new-patient              — /online-forms
//   contact (again)          — the sitewide contact modal (BaseLayout)
//   reputation-feedback      — ReputationWidget's negative-feedback stage
//
// Leave a key out (or empty) and that form renders GravityFormEmbed's
// placeholder instead — safe to fill these in one at a time during client
// intake, never blocks a build.
export const gravityFormEmbeds: Record<string, string> = {
  // Fetch A Vet: only the unlinked /how-did-we-do ReputationWidget uses the iframe; the site-wide
  // ReputationModal keeps its Webflow form, which posts to the same GF form (formEndpoints below).
  "reputation-feedback": `<iframe src="//onboarding.apexveterinarymarketing.com/gfembed/?f=1083" width="100%" height="500" frameBorder="0" class="gfiframe"></iframe>`,
};

// Fetch A Vet replica: the live Webflow forms keep their Webflow markup and post straight to the
// Gravity Forms REST API (no auth; CORS allowed), as on the Feeling Pawsitive replica. Each form's
// own input names map to GF "input_<id>" keys (multi-input fields use input_<id>_<n>). The GF forms
// were made from the [PRACTICE] templates 803/804/806 on 2026-11-30. Already-GF forms on live are
// iframes in the pages themselves: 79 appointment, 77 new client form, 100/101 careers.
const GF = "https://onboarding.apexveterinarymarketing.com/wp-json/gf/v2/forms";
const addr = (prefix: string, id: number) => ({
  [`${prefix}Street-Address`]: `input_${id}_1`, [`${prefix}Apt---Suite`]: `input_${id}_2`, [`${prefix}City`]: `input_${id}_3`,
  [`${prefix}State`]: `input_${id}_4`, [`${prefix}Zip-Code`]: `input_${id}_5`,
});
const contactFields = { name: "input_1", email: "input_4", Subject: "input_5", "Your-Message": "input_6" };
export const gfForms: Record<string, { id: number; fields: Record<string, string> }> = {
  "general-requests": { id: 1080, fields: contactFields }, // Fetch A Vet - General Request Form
  "client-feedback": { id: 1081, fields: contactFields }, // Fetch A Vet - Client Feedback Form
  "address-change": { // Fetch A Vet - Change of Address Form
    id: 1082,
    fields: { name: "input_1", ...addr("Old-", 10), ...addr("New-", 11), "phone-class": "input_12", Phone: "input_3", email: "input_4", "Efective-Date": "input_13" },
  },
  "reputation-feedback": { // Fetch A Vet - How'd We Do? ("What Can We Improve?": modal + /how-we-do)
    id: 1083,
    fields: { name: "input_8", "name-2": "input_8", Name: "input_8", "Phone-Number": "input_4", "Phone-Number-2": "input_4", email: "input_5", "email-2": "input_5", Email: "input_5", Message: "input_9", "Message-2": "input_9" },
  },
  "new-client": { // Fetch A Vet - New Client Form
    id: 1084,
    fields: {
      name: "input_1", ...addr("", 4), "phone-class": "input_25", Phone: "input_6", email: "input_5",
      "Pet-s-Name": "input_15", "Pet-s-Age": "input_26", "Pet-s-Breed": "input_17", "Pet-Type": "input_16", "Pet-Gender": "input_19", "Pet-Reproduction": "input_27",
      "vaccines-current": "input_28", "medical-records": "input_29", "Request-Medical-Records": "input_30", "Former-Veterinary-Practice": "input_31",
      "transfer-records": "input_32", "Call-for-appointment": "input_33", "Visit-Reason": "input_34", "Special-Requests": "input_35", "Additional-Pets": "input_36", "TOS-Agreement": "input_37",
    },
  },
};

export const formEndpoints: Record<string, string | undefined> = Object.fromEntries(
  Object.entries(gfForms).map(([key, f]) => [key, `${GF}/${f.id}/submissions`]),
);
