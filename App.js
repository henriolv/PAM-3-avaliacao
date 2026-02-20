import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { StatusBar } from "expo-status-bar";

// --- Componentes Atômicos ---

const Campo = ({ label, senha, ...props }) => (
  <View style={styles.campo}>
    <Text style={styles.label}>{label}</Text>
    <TextInput
      style={styles.input}
      placeholderTextColor="#888"
      autoCorrect={false}
      autoCapitalize="none"
      secureTextEntry={senha}
      {...props}
    />
  </View>
);

const Botao = ({ texto, onPress, disabled, cor = "#00b894" }) => (
  <TouchableOpacity
    disabled={disabled}
    onPress={onPress}
    style={[styles.button, { backgroundColor: disabled ? "#555" : cor }]}
  >
    <Text style={styles.buttonText}>{texto}</Text>
  </TouchableOpacity>
);

// --- Lógica e Telas ---

export default function AuthApp() {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ nome: "", email: "", senha: "" });

  const validar = () => {
    const { nome, email, senha } = form;
    if (!isLogin && nome.length < 2) return Alert.alert("Erro", "Nome muito curto");
    if (!/\S+@\S+\.\S+/.test(email)) return Alert.alert("Erro", "Email inválido");
    if (senha.length < 6) return Alert.alert("Erro", "Senha (mín. 6 caracteres)");
    return true;
  };

  const handleAuth = () => {
    if (validar()) {
      Alert.alert(isLogin ? "Bem-vindo! 😎" : "Conta criada! 🎉");
      if (!isLogin) setIsLogin(true);
      setForm({ nome: "", email: "", senha: "" });
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <Text style={styles.title}>{isLogin ? "Login 🔐" : "Cadastro 🚀"}</Text>

      {!isLogin && (
        <Campo 
          label="Nome" 
          value={form.nome} 
          onChangeText={(v) => setForm({ ...form, nome: v })} 
        />
      )}

      <Campo 
        label="Email" 
        keyboardType="email-address"
        value={form.email} 
        onChangeText={(v) => setForm({ ...form, email: v })} 
      />

      <Campo 
        label="Senha" 
        senha 
        value={form.senha} 
        onChangeText={(v) => setForm({ ...form, senha: v })} 
      />

      <Botao 
        texto={isLogin ? "Entrar" : "Cadastrar"} 
        onPress={handleAuth} 
        cor={isLogin ? "#00b894" : "#0984e3"}
      />

      <TouchableOpacity onPress={() => setIsLogin(!isLogin)}>
        <Text style={styles.link}>
          {isLogin ? "Criar uma conta" : "Já tenho conta"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

// --- Estilos ---

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#121212", justifyContent: "center", padding: 25 },
  title: { fontSize: 32, fontWeight: "bold", color: "#fff", marginBottom: 30, textAlign: "center" },
  campo: { marginBottom: 15 },
  label: { color: "#aaa", marginBottom: 6, fontSize: 13 },
  input: { backgroundColor: "#1e1e1e", color: "#fff", padding: 15, borderRadius: 10, fontSize: 16 },
  button: { padding: 15, borderRadius: 10, alignItems: "center", marginTop: 10 },
  buttonText: { color: "#fff", fontWeight: "bold" },
  link: { color: "#00b894", textAlign: "center", marginTop: 20 },
});