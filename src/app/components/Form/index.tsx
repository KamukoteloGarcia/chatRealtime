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
import { styles } from "./styles";
import { Link, router } from "expo-router";
import { supabase } from "../../lib/supabase";
import { useUserStore } from "../store/userStore";


export default function Form() {
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const moveAnim = useRef(new Animated.Value(60)).current;

  //Estados dos inputs

  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')

  const setUser = useUserStore((state)=> state.setUser)

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true }),
      Animated.timing(moveAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
    ]).start();
  }, []);

  //Função logar para ter acesso no chat

  async function Logar(){
    if(!senha || !email){
      Alert.alert('Os campos precisam ser preenchidos!')
      return;
    }
    const {data, error} = await supabase.auth.signInWithPassword({
      email,
      password: senha
    })
    if(error){
      Alert.alert('Error ' +error.message)
     
      return;
    }
    if(data.user){
      //Buscar os dados na tabela users
      const {data: userData, error: userError} = await supabase
      .from('users')
      .select('*')
      .eq('id', data.user.id)
      .single()
      if(userError){
        Alert.alert(userError.message)
        return;
      }
      //Actualizando o zustand
     setUser({
        id: userData.id,
        nome: userData.nome,
        avatar_url: userData.avatar_url,
      });

      Alert.alert('Sucess!')
      router.push('/components/(painel)/screens/Home/Home')
    } 
    
  }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <LinearGradient
        colors={["#0f2027", "#203a43", "#2c5364"]}
        style={styles.container}
      >
        <ScrollView contentContainerStyle={{ flexGrow: 1, justifyContent: "center", }} keyboardShouldPersistTaps="handled">
          <View style={[styles.logoContainer, { marginTop: -40 }]}>
            <Image
              source={{ uri: "https://cdn-icons-png.flaticon.com/512/9131/9131529.png" }}
              style={styles.logo}
            />
            <Text style={styles.title}>Login</Text>
            <Text style={styles.subtitle}>Faça login para continuar no chat</Text>
          </View>

          <View style={styles.form}>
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

            <View style={styles.inputBox}>
              <Ionicons name="lock-closed-outline" size={22} color="#fff" />
              <TextInput
                style={styles.input}
                placeholder="Senha"
                placeholderTextColor="#aaa"
                value={senha}
                onChangeText={setSenha}
              />
              <Ionicons name="eye-outline" size={22} color="#fff" />
            </View>

            <Pressable style={styles.button}
            onPress={Logar}
            >
              <LinearGradient
                colors={["#6a11cb", "#2575fc"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={styles.gradientButton}
              >
                <Text style={styles.buttonText}>Entrar</Text>
              </LinearGradient>
            </Pressable>
           <View>
             <Link href='/components/(auth)/cadastro/cadastrar'>
            <Text style={styles.footerText}>
              Não tem uma conta? <Text style={styles.link}>Cadastre-se</Text>
            </Text>
            </Link>
           </View>
          </View>
        </ScrollView>
      </LinearGradient>
    </TouchableWithoutFeedback>
  );
}
