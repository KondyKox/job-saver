interface Applicant {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
}

interface CoverLetterProps {
  offerTitle: string;
  companyName: string;
  applicant: Applicant;
}

export type GenerateState =
  | { message: string; coverLetter?: undefined }
  | { coverLetter: string; message?: undefined }
  | undefined;

export type GenerateAction = (
  prev: GenerateState,
  formData: FormData,
) => Promise<GenerateState>;

export interface GeneratorProps extends CoverLetterProps {
  offerId: number;
  initialCoverLetter: string | null;
  /** Server action in the app, localStorage in the demo. */
  onSave: (offerId: number, text: string) => Promise<{ ok: boolean }>;
  /** Left out in the demo: AI calls cost quota, so the button is disabled there. */
  onGenerate?: GenerateAction;
  /** Shows a warning: the AI has little to work with. */
  shortDescription?: boolean;
}

export interface PDF_Props extends CoverLetterProps {
  content: string;
}
