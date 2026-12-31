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

/** Polish typography: "w", "z", "i" shouldn't end a line, so they stick to the next word. */
const keepShortWords = (text: string) =>
  text.replace(/(?<=^|\s)([aiouwz]) /gi, "$1\u00A0");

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
        <View style={styles.subject}>
          <Text style={styles.offerTitle}>{offerTitle}</Text>
          <Text style={styles.company}>{companyName}</Text>
        </View>
        {paragraphs.map((p, i) => (
          <Text key={i} style={styles.paragraph}>
            {keepShortWords(p)}
          </Text>
        ))}
      </Page>
    </Document>
  );
};

export default CoverLetterPDF;
