import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  logoContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  logo: {
    width: 110,
    height: 110,
    borderRadius: 25,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 5 },
    shadowRadius: 10,
  },
  title: {
    fontSize: 30,
    color: "#fff",
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  subtitle: {
    color: "#ccc",
    fontSize: 15,
    marginTop: 4,
  },
  form: {
    width: "85%",
    alignSelf: "center",
    backgroundColor: "rgba(255,255,255,0.06)",
    borderRadius: 18,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    marginHorizontal: 27,
    marginBottom: 100,
  },
  inputBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.1)",
    borderRadius: 12,
    marginBottom: 20,
    paddingHorizontal: 15,
  },
  input: {
    flex: 1,
    padding: 13,
    color: "#fff",
    fontSize: 16,
  },
  button: {
    borderRadius: 14,
    overflow: "hidden",
    marginTop: 10,
  },
  gradientButton: {
    paddingVertical: 15,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    letterSpacing: 0.5,
  },
  googleButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#af9eec",
    paddingVertical: 12,
    borderRadius: 12,
    marginTop: 15,
  },
  googleText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  footerText: {
    textAlign: "center",
    color: "#ccc",
    marginTop: 25,
  },
  link: {
    color: "#6a8bff",
    fontWeight: "700",
    
  },
  content: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingTop: 40,
  },
});
