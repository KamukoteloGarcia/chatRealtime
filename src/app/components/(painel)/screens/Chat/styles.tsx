// styles.ts
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 20,
    paddingHorizontal: 16,
    backgroundColor: "#fff",
    borderBottomWidth: 0.5,
    borderColor: "#ddd",
  },
  avatar: { width: 50, height: 50, borderRadius: 25, borderWidth: 1, borderColor: "#ccc" },
  headerNome: { fontSize: 20, fontWeight: "600", marginLeft: 14, flex: 1, color: "#333" },

  // Mensagens
  mensagem: {
    padding: 12,
    borderRadius: 20,
    marginVertical: 6,
    maxWidth: "75%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 1,
    elevation: 1,
  },
  minhaMensagem: { backgroundColor: "#2e79e6", alignSelf: "flex-end", borderBottomRightRadius: 2 },
  outraMensagem: { backgroundColor: "#fff", alignSelf: "flex-start", borderBottomLeftRadius: 2 },
  minhaMensagemTexto: { color: "#fff", fontSize: 16 },
  outraMensagemTexto: { color: "#333", fontSize: 16 },
  horario: { fontSize: 10, color: "#ccc", alignSelf: "flex-end", marginTop: 4 },
  minhaHora: { color: "rgba(255,255,255,0.7)" },
  outraHora: { color: "#999" },

  // Rodapé / input
  rodape: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#fff",
    borderTopWidth: 0.5,
    borderColor: "#ddd",
  },
  input: {
    flex: 1,
    minHeight: 48,
    maxHeight: 120,
    borderWidth: 1,
    borderColor: "#e0e0e0",
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginRight: 8,
    fontSize: 16,
    backgroundColor: "#f9f9f9",
  },
  botaoEnviar: {
    backgroundColor: "#007AFF",
    width: 48,
    height: 48,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
  },
  botaoDesabilitado: { backgroundColor: "#A9A9A9" },
  textoBotao: { color: "#fff", fontWeight: "600" },

  // Lista de mensagens
  lista: { padding: 12, paddingBottom: 12 },
});
