import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  Pressable,
  ActivityIndicator,
  StyleSheet,
} from "react-native";
import { useUserStore } from "../../../store/userStore";
import { supabase } from "@/src/app/lib/supabase";
import { router } from "expo-router";

export default function Home() {
  const usuarioLogado = useUserStore((state) => state.user);
  const [usuarios, setUsuarios] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (usuarioLogado?.id) buscarUsuarios();
    else setLoading(false);
  }, [usuarioLogado]);

  async function buscarUsuarios() {
    setLoading(true);

    const { data, error } = await supabase
      .from("users")
      .select("id, nome, avatar_url");

    if (error) {
      console.error("Erro ao buscar usuários:", error.message);
      setLoading(false);
      return;
    }

    const usuariosFiltrados = data.filter(
      (u: any) => u.id !== usuarioLogado?.id
    );
    setUsuarios(usuariosFiltrados);
    setLoading(false);
  }

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#2575fc" />
      </View>
    );
  }

  if (usuarios.length === 0) {
    return (
      <View style={styles.center}>
        <Text style={styles.textoVazio}>Nenhum outro usuário encontrado.</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.titulo}>Conversas</Text>
      {usuarios.map((usuario) => (
        <Pressable
          key={usuario.id}
          style={styles.cardUsuario}
          onPress={() => {
            router.push({
              pathname: "/components/(painel)/screens/Chat/[receiverId]",
              params: {
                receiverId: usuario.id,
                receiverName: usuario.nome,
                receiverAvatar: usuario.avatar_url,
              },
            });
          }}
        >
          <Image
            source={{
              uri:
                usuario.avatar_url ||
                "https://cdn-icons-png.flaticon.com/512/9131/9131529.png",
            }}
            style={styles.avatar}
          />
          <View>
            <Text style={styles.nomeUsuario}>{usuario.nome}</Text>
            <Text style={styles.status}>Toque para conversar</Text>
          </View>
        </Pressable>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: "#f8faff",
  },
  titulo: {
    fontSize: 24,
    fontWeight: "700",
    color: "#2575fc",
    marginBottom: 25,
    textAlign: "center",
  },
  cardUsuario: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 3,
  },
  avatar: {
    width: 55,
    height: 55,
    borderRadius: 30,
    marginRight: 15,
    borderWidth: 2,
    borderColor: "#2575fc",
  },
  nomeUsuario: {
    fontSize: 17,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  status: {
    fontSize: 13,
    color: "#6c757d",
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8faff",
  },
  textoVazio: {
    fontSize: 16,
    color: "#666",
  },
});
