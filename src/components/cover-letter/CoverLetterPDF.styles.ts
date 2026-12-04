import { StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    paddingTop: 55,
    paddingBottom: 55,
    paddingHorizontal: 60,
    fontFamily: "Helvetica",
    fontSize: 11,
    color: "#262626",
    backgroundColor: "#FFFFFF",
  },

  header: {
    marginBottom: 40,
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E5E5",
  },

  name: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#171717",
    marginBottom: 8,
  },

  contact: {
    fontSize: 9,
    color: "#737373",
    lineHeight: 1.6,
  },

  offer: {
    marginBottom: 35,
  },

  offerTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: "#171717",
    marginBottom: 8,
  },

  companyName: {
    fontSize: 12,
    color: "#525252",
  },

  contentContainer: {
    flexGrow: 1,
  },

  paragraph: {
    fontSize: 11,
    lineHeight: 1.7,
    color: "#404040",
    textAlign: "justify",
    marginBottom: 12,
  },
});

export default styles;
