import React, { useEffect, useState, useRef, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  Image,
  Keyboard,
  Animated,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LinearGradient } from "expo-linear-gradient";
import Ionicons from '@expo/vector-icons/Ionicons';

import { useUserStore } from "../../../store/userStore";
import { supabase } from "@/src/app/lib/supabase";
import { useLocalSearchParams } from "expo-router";

// TIPAGEM
type Mensagem = {
  id: string;
  remetente_id: string;
  destinatario_id: string;
  conteudo: string;
  criado_em: string;
};

// Avatar padrão
const DEFAULT_AVATAR = "https://cdn-icons-png.flaticon.com/512/9131/9131529.png";

// Função para garantir que o parâmetro seja string
const getParamAsString = (param: string | string[] | undefined): string => {
  if (Array.isArray(param)) return param[0] || "";
  return param || "";
};

export default function Chat() {
  const params = useLocalSearchParams();

  const receiverId = getParamAsString(params.receiverId);
  const receiverName = getParamAsString(params.receiverName) || "Usuário Desconhecido";
  const receiverAvatar = getParamAsString(params.receiverAvatar);
  const usuarioLogado = useUserStore((state) => state.user);

  const [mensagens, setMensagens] = useState<Mensagem[]>([]);
  const [mensagemInput, setMensagemInput] = useState("");
  const [loading, setLoading] = useState(true);

  const flatListRef = useRef<FlatList<Mensagem>>(null);
  const animacaoInferior = useRef(new Animated.Value(0)).current;

  // Função para rolar a lista de mensagens para o fim
  const rolarParaBaixo = useCallback(() => {
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 50);
  }, []);

  /** Buscar mensagens antigas do Supabase */
  const buscarMensagens = useCallback(async () => {
    if (!usuarioLogado?.id || !receiverId) return;
    setLoading(true);

    const { data, error } = await supabase
      .from("messages")
      .select("*")
      .or(
        `and(remetente_id.eq.${usuarioLogado.id},destinatario_id.eq.${receiverId}),and(remetente_id.eq.${receiverId},destinatario_id.eq.${usuarioLogado.id})`
      )
      .order("criado_em", { ascending: true });

    if (error) console.error("Erro ao buscar mensagens:", error.message);
    setMensagens(data || []);
    setLoading(false);
    rolarParaBaixo();
  }, [usuarioLogado?.id, receiverId, rolarParaBaixo]);

  // Busca mensagens ao iniciar o chat
  useEffect(() => {
    buscarMensagens();
  }, [buscarMensagens]);

  /** Realtime: assinatura da publicação messages_pub */
  useEffect(() => {
    if (!usuarioLogado?.id || !receiverId) return;

    const canal = supabase
      .channel('public:messages') // conecta à publicação messages_pub
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'messages' },
        (payload) => {
          const novaMensagem = payload.new as Mensagem;

          // Filtra apenas mensagens entre o usuário logado e o destinatário
          const isRelevant =
            (novaMensagem.remetente_id === usuarioLogado.id && novaMensagem.destinatario_id === receiverId) ||
            (novaMensagem.remetente_id === receiverId && novaMensagem.destinatario_id === usuarioLogado.id);

          if (isRelevant) {
            setMensagens(prev => {
              // Evita duplicação de mensagens
              if (prev.some(msg => msg.id === novaMensagem.id)) return prev;
              return [...prev, novaMensagem];
            });
            rolarParaBaixo();
          }
        }
      )
      .subscribe();

    // Remove canal ao desmontar
    return () => {
      supabase.removeChannel(canal);
    };
  }, [usuarioLogado?.id, receiverId, rolarParaBaixo]);

  /** Ajusta animação do teclado */
  useEffect(() => {
    const abrirTeclado = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillShow" : "keyboardDidShow",
      (evento) => {
        Animated.timing(animacaoInferior, {
          toValue: evento.endCoordinates.height,
          duration: 200,
          useNativeDriver: false,
        }).start();
        rolarParaBaixo();
      }
    );

    const fecharTeclado = Keyboard.addListener(
      Platform.OS === "ios" ? "keyboardWillHide" : "keyboardDidHide",
      () => {
        Animated.timing(animacaoInferior, {
          toValue: 0,
          duration: 200,
          useNativeDriver: false,
        }).start();
      }
    );

    return () => {
      abrirTeclado.remove();
      fecharTeclado.remove();
    };
  }, [animacaoInferior, rolarParaBaixo]);

  /** Enviar mensagem */
  const enviarMensagem = async () => {
    if (!mensagemInput.trim() || !usuarioLogado || !receiverId) return;
    const conteudo = mensagemInput.trim();
    const remetenteId = usuarioLogado.id;

    setMensagemInput("");

    const { data, error } = await supabase
      .from("messages")
      .insert({
        remetente_id: remetenteId,
        destinatario_id: receiverId,
        conteudo,
      })
      .select()
      .single();

    if (error) {
      console.error("Erro ao enviar mensagem:", error.message);
      return;
    }

    if (data) {
      // Simulação de notificação push (remover depois)
      Alert.alert(
        "🔔 Simulação",
        `Notificação para ${receiverName} disparada no backend!`
      );
      setMensagens(prev => [...prev, data as Mensagem]);
    }

    rolarParaBaixo();
  };

  /** Renderiza cada mensagem */
  const renderMensagem = ({ item }: { item: Mensagem }) => {
    const enviadoPorMim = item.remetente_id === usuarioLogado?.id;
    return (
      <View
        style={[
          chatStyles.mensagem,
          enviadoPorMim ? chatStyles.minhaMensagem : chatStyles.outraMensagem,
        ]}
      >
        <Text
          style={enviadoPorMim ? chatStyles.minhaMensagemTexto : chatStyles.outraMensagemTexto}
        >
          {item.conteudo}
        </Text>
        <Text
          style={[
            chatStyles.horario,
            enviadoPorMim ? chatStyles.minhaHora : chatStyles.outraHora,
          ]}
        >
          {new Date(item.criado_em).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>
      </View>
    );
  };

  // --- Renderização Principal ---
  if (loading || !usuarioLogado) {
    return (
      <LinearGradient colors={['#1c2941', '#2c3e50']} style={chatStyles.center}>
        <ActivityIndicator size="large" color="#6a8bff" />
        <Text style={{ marginTop: 10, color: '#fff' }}>Carregando chat...</Text>
      </LinearGradient>
    );
  }

  if (!receiverId) {
    return (
      <View style={chatStyles.center}>
        <Text style={{ color: 'red' }}>Erro: ID do destinatário não encontrado.</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <LinearGradient colors={['#1c2941', '#2c3e50']} style={styles.container}>
        <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
          {/* Cabeçalho */}
          <View style={chatStyles.header}>
            <View style={chatStyles.headerInfo}>
              <Image
                source={{ uri: receiverAvatar.length > 0 ? receiverAvatar : DEFAULT_AVATAR }}
                style={chatStyles.avatar}
              />
              <Text style={chatStyles.headerNome}>{receiverName}</Text>
            </View>
            <View style={chatStyles.headerActions}>
              <Pressable onPress={() => alert('Chamada de Vídeo')} style={{ marginRight: 20 }}>
                <Ionicons name="videocam-outline" size={26} color="#6a8bff" />
              </Pressable>
              <Pressable onPress={() => alert('Chamada de Voz')}>
                <Ionicons name="call-outline" size={24} color="#6a8bff" />
              </Pressable>
            </View>
          </View>

          {/* Lista de mensagens */}
          <FlatList
            ref={flatListRef}
            data={mensagens}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderMensagem}
            contentContainerStyle={chatStyles.lista}
            showsVerticalScrollIndicator={false}
            onContentSizeChange={rolarParaBaixo}
          />

          {/* Caixa de mensagem */}
          <Animated.View style={[chatStyles.rodape, { marginBottom: animacaoInferior }]}>
            <TextInput
              style={chatStyles.input}
              value={mensagemInput}
              onChangeText={setMensagemInput}
              placeholder="Mensagem..."
              multiline
              placeholderTextColor="#999"
            />
            <Pressable
              style={[chatStyles.botaoEnviar, !mensagemInput.trim() && chatStyles.botaoDesabilitado]}
              onPress={enviarMensagem}
              disabled={!mensagemInput.trim()}
            >
              <Ionicons name="send" size={20} color="#FFF" />
            </Pressable>
          </Animated.View>
        </KeyboardAvoidingView>
      </LinearGradient>
    </SafeAreaView>
  );
}

// Estilos gerais
const styles = StyleSheet.create({
  container: { flex: 1 },
});

// Estilos específicos do chat
const chatStyles = StyleSheet.create({
  center: { flex: 1, justifyContent: "center", alignItems: "center" },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: 'space-between',
    padding: 12,
    paddingBottom: 15,
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.1)',
    shadowOpacity: 0.1,
    shadowRadius: 5,
  },
  headerInfo: { flexDirection: "row", alignItems: "center" },
  headerActions: { flexDirection: 'row', alignItems: 'center' },
  headerNome: { fontSize: 18, fontWeight: "bold", marginLeft: 12, color: "#fff" },
  avatar: { width: 45, height: 45, borderRadius: 22.5 },
  lista: { padding: 10, paddingBottom: 80 },

  mensagem: {
    maxWidth: "80%",
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 20,
    marginBottom: 8,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
  },

  minhaMensagem: { backgroundColor: "#6a8bff", alignSelf: "flex-end", borderBottomRightRadius: 5 },
  outraMensagem: { backgroundColor: "rgba(255,255,255,0.15)", alignSelf: "flex-start", borderBottomLeftRadius: 5 },

  minhaMensagemTexto: { color: "#fff", fontSize: 16, lineHeight: 22 },
  outraMensagemTexto: { color: "#fff", fontSize: 16, lineHeight: 22 },

  horario: { fontSize: 10, marginTop: 4, opacity: 0.7 },
  minhaHora: { color: "#eee", textAlign: "right" },
  outraHora: { color: "#ccc", textAlign: "left" },

  rodape: { flexDirection: "row", alignItems: "flex-end", padding: 8, borderTopWidth: 1, borderTopColor: 'rgba(255,255,255,0.1)' },
  input: { flex: 1, paddingHorizontal: 15, paddingTop: 10, paddingBottom: 10, borderRadius: 25, backgroundColor: "rgba(255,255,255,0.1)", marginRight: 8, maxHeight: 100, minHeight: 40, color: "#fff", fontSize: 16 },
  botaoEnviar: { backgroundColor: "#6a8bff", width: 40, height: 40, justifyContent: 'center', alignItems: 'center', borderRadius: 20 },
  botaoDesabilitado: { backgroundColor: "#555" },
});
