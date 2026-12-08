import { registerErrorMessages } from "@/lib/errors";

/** User-facing copy for this feature's API error codes (see types.ts → AdmissionsErrorCode). */
registerErrorMessages({
  "admissions.lead_duplicate": {
    en: "This child already has an enquiry with the same parent number.",
    hi: "इस बच्चे की पूछताछ इसी नंबर से पहले से दर्ज है।",
  },
  "admissions.invalid_phone": {
    en: "Please enter a valid 10-digit mobile number.",
    hi: "कृपया सही 10 अंकों का मोबाइल नंबर डालें।",
  },
});
