import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#0f2027",
    paddingTop: 50 // mesmo fundo do login
  },
  titulo: {
    fontSize: 26,
    fontWeight: "700",
    marginBottom: 27,
    color: "#fff",
    
  },
  cardUsuario: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.08)", // leve transparência
    padding: 15,
    borderRadius: 18,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 5, // sombra no Android
    transitionDuration: "200ms",
  },
  cardPressable: {
    flex: 1,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 15,
    borderWidth: 2,
    borderColor: "#2575fc", // detalhe azul
  },
  nomeUsuario: {
    fontSize: 18,
    color: "#fff",
    fontWeight: "600",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
