import { Document, Page, Text, View } from "@react-pdf/renderer";
import { applicant } from "./cover-letter.config";
import styles from "./CoverLetterPDF.styles";

interface Props {
  content: string;
  offerTitle: string;
  companyName: string;
}

const CoverLetterPDF = ({ content, offerTitle, companyName }: Props) => {
  // Split content into paragraphs
  const paragraphs = content
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Applicant information */}
        <View style={styles.header}>
          <Text style={styles.name}>
            {applicant.firstName} {applicant.lastName}
          </Text>

          <Text style={styles.contact}>{applicant.email}</Text>

          <Text style={styles.contact}>{applicant.phone}</Text>
        </View>

        {/* Job information */}
        <View style={styles.offer}>
          <Text style={styles.offerTitle}>{offerTitle}</Text>
          <Text style={styles.companyName}>{companyName}</Text>
        </View>

        {/* Cover letter */}
        <View style={styles.contentContainer}>
          {paragraphs.map((paragraph, index) => (
            <Text key={index} style={styles.paragraph}>
              {paragraph}
            </Text>
          ))}
        </View>
      </Page>
    </Document>
  );
};

export default CoverLetterPDF;
