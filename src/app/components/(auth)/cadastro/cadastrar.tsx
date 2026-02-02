import React, { useRef, useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Image,
  TouchableWithoutFeedback,
  Keyboard,
  Animated,
  ScrollView,
  Alert,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { AntDesign } from "@expo/vector-icons"; // Ícone Google
import { styles } from "./style";
import { useUserStore } from "../../store/userStore";
import { supabase } from "@/src/app/lib/supabase";
import { Link, router } from "expo-router";

export default function Cadastro() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const moveAnim = useRef(new Animated.Value(60)).current;

  //Estados do Inputs!
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [laoding, setLoading] = useState(false)

  const setUser = useUserStore((state) => state.setUser)
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(moveAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
    ]).start();
  }, []);

 async function CadastrarUser() {
    if (!nome || !email || !senha) {
      Alert.alert('Os campos precisam ser preenchidos!')
      return;
    }
    //Criação do user no supabase Auth.User

    const {data, error} = await supabase.auth.signUp({
      email,
      password: senha
    })
    if(error){
      Alert.alert("Error " +error.message)
      return;
    }
    if(data.user){
        //Criar usuario na tabela users
        const {error: userError} = await supabase.from('users').insert({
        id: data.user.id,
        nome,
        avatar_url: null,
      });
       if (userError) {
        Alert.alert("Erro", userError.message);
        console.log( userError)
        return;
      }
       //Atualizar Zustand
      setUser({
        id: data.user.id,
        nome,
        avatar_url: null,
      });

      Alert.alert("Sucesso", "Cadastro realizado!");
      router.back();
    }
  

  }

  


return (
  <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
    <LinearGradient
      colors={["#0f2027", "#203a43", "#2c5364"]}
      style={styles.container}
    >
      <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "center" }} keyboardShouldPersistTaps="handled">
        <View style={[styles.logoContainer, { marginTop: -40 }]}>
          <Image
            source={{ uri: "https://cdn-icons-png.flaticon.com/512/9131/9131529.png" }}
            style={styles.logo}
          />
          <Text style={styles.title}>Cadastro</Text>
          <Text style={styles.subtitle}>Se cadastre para continuar no chat</Text>
        </View>

        <View style={styles.form}>
          {/* Campo Nome */}
          <View style={styles.inputBox}>
            <Ionicons name="person-outline" size={22} color="#fff" />
            <TextInput
              style={styles.input}
              placeholder="Nome"
              placeholderTextColor="#aaa"
              keyboardType="default" // tipo alterado para teste
              value={nome}
              onChangeText={setNome}
            />
          </View>

          {/* Campo Email */}
          <View style={styles.inputBox}>
            <Ionicons name="mail-outline" size={22} color="#fff" />
            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#aaa"
              keyboardType="email-address"
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* Campo Senha */}
          <View style={styles.inputBox}>
            <Ionicons name="lock-closed-outline" size={22} color="#fff" />
            <TextInput
              style={styles.input}
              placeholder="Senha"
              placeholderTextColor="#aaa"
              secureTextEntry={true}
              value={senha}
              onChangeText={setSenha}
            />
            <Ionicons name="eye-outline" size={22} color="#fff" />
          </View>

          {/* Botão Cadastrar */}
          <Pressable style={styles.button}
            onPress={CadastrarUser}
          >
            <LinearGradient
              colors={["#6a11cb", "#2575fc"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.gradientButton}
            >
              <Text style={styles.buttonText}>Cadastrar</Text>
            </LinearGradient>
          </Pressable>

          <Link href='/components/Form'>
          <Text style={styles.footerText}>
            Já tem uma conta? <Text style={styles.link}>Login</Text>
            
          </Text>
          </Link>
        </View>
      </ScrollView>
    </LinearGradient>
  </TouchableWithoutFeedback>
);
}
