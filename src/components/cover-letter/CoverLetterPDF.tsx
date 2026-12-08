import { Document, Font, Page, Text, View } from "@react-pdf/renderer";
import styles from "./CoverLetterPDF.styles";
import { PDF_Props } from "./types";

Font.register({
  family: "Roboto",
  fonts: [
    { src: "/fonts/Roboto-Regular.ttf", fontWeight: 400 },
    { src: "/fonts/Roboto-Bold.ttf", fontWeight: 700 },
  ],
});
Font.registerHyphenationCallback((word) => [word]);

const CoverLetterPDF = ({
  content,
  offerTitle,
  companyName,
  applicant,
}: PDF_Props) => {
  // Split content into paragraphs
  const paragraphs = content
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);

  return (
    <Document
      title={`Cover letter - ${applicant.firstName} ${applicant.lastName}`}
    >
      <Page size="A4" style={styles.page}>
        <View style={styles.header}>
          <Text style={styles.name}>
            {applicant.firstName} {applicant.lastName}
          </Text>
          <Text style={styles.contact}>
            {applicant.email} · {applicant.phone}
          </Text>
        </View>
        <Text style={styles.subject}>
          {offerTitle} · {companyName}
        </Text>
        {paragraphs.map((p, i) => (
          <Text key={i} style={styles.paragraph}>
            {p}
          </Text>
        ))}
      </Page>
    </Document>
  );
};

export default CoverLetterPDF;
