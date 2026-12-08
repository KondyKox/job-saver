// src/lib/applicant.ts
export const getApplicant = () => ({
  firstName: process.env.APPLICANT_FIRST_NAME ?? "",
  lastName: process.env.APPLICANT_LAST_NAME ?? "",
  email: process.env.APPLICANT_EMAIL ?? "",
  phone: process.env.APPLICANT_PHONE ?? "",
});
