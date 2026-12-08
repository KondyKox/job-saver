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

export interface GeneratorProps extends CoverLetterProps {
  offerId: number;
}

export interface PDF_Props extends CoverLetterProps {
  content: string;
}
