import { StyleSheet } from "@react-pdf/renderer";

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
    marginBottom: 28,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5E5",
  },
  name: { fontSize: 18, fontWeight: 700, color: "#171717", marginBottom: 4 },
  contact: { fontSize: 9.5, color: "#737373" },
  subject: { fontSize: 10, color: "#737373", marginBottom: 22 },
  paragraph: { marginBottom: 12, textAlign: "left" },
});

export default styles;
