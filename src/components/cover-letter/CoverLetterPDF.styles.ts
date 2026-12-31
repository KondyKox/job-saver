import { StyleSheet } from "@react-pdf/renderer";

/** Same accent as in the CV, so the two files look like a set. */
const ACCENT = "#1F4E5F";

const styles = StyleSheet.create({
  page: {
    paddingTop: 56,
    paddingBottom: 56,
    paddingHorizontal: 64,
    fontFamily: "Roboto",
    fontSize: 11,
    color: "#262626",
    lineHeight: 1.6,
  },
  header: {
    marginBottom: 24,
    paddingBottom: 12,
    borderBottomWidth: 1.5,
    borderBottomColor: ACCENT,
  },
  name: { fontSize: 20, fontWeight: 700, color: ACCENT, marginBottom: 4 },
  contact: { fontSize: 9.5, color: "#595959" },
  subject: { marginBottom: 20 },
  offerTitle: { fontSize: 12, fontWeight: 700, color: "#171717" },
  company: { fontSize: 10, color: "#595959" },
  paragraph: { marginBottom: 12, textAlign: "justify" },
});

export default styles;
