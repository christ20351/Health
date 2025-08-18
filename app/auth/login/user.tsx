import { Link, useRouter } from "expo-router";
import React, { useState } from "react";
import {
  Alert,
  Dimensions,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import axios from "axios";
import Toast from "react-native-toast-message";
import { useMutation } from "@tanstack/react-query";
import { authClient } from "@/utils/auth-client";

const { width } = Dimensions.get("window");

interface userLoginI {
  email: string;
  password: string;
}

export default function User() {
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsloading] = useState(false);
  const [isgoogle, setIsgoogle] = useState(false);

  const router = useRouter();

  const isValidEmail = (email: string) => {
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    return isValid;
  };

  const SignInWithEmailAndPwd = async () => {
    setIsloading(true);

    if (!email.trim() || !pwd.trim()) {
      Alert.alert("Erreur", "Veuillez remplir tous les champs");
      setIsloading(false);
      return;
    }

    if (!isValidEmail(email)) {
      Alert.alert("Erreur", "Veuillez entrer un email valide");
      setIsloading(false);
      return;
    }

    isValidEmail(email);

    const handleLogin = async () => {
      await authClient.signIn.email(
        {
          email: email,
          password: pwd,
        },
        {
          onSuccess: async (response) => {
            console.log("Connexion reussie");
             setIsloading(false);
            Toast.show({
              text1: "Connexion reussit",
              text2: response.data,
              type: "success",
              visibilityTime: 4000,
            });
            router.push("/account");
          },
          onError: async (ctx) => {
            console.log(ctx);
            setIsloading(false);
            if (ctx.error.status === 0) {
              Alert.alert("Please verify your email address or password");
              return;
            }

            console.log("Connexion echouee");
            Toast.show({
              text1: "Connexion echouee",
              text2: "verifiez vos identifiants",
              type: "error",
              visibilityTime: 4000,
            });
            router.replace("/");
            return
          },
        }
      );
    };
    handleLogin();
  };

  const handleLoginGoogle = async () => {
    setIsgoogle(true);
    await authClient.signIn.social(
      {
        provider: "google",
        callbackURL: "http://localhost:8081/account",
      },
      {
        onSuccess: async (response) => {
          console.log("Connexion Google reussie");

          Toast.show({
            text1: "Connexion reussie",
            text2: "Bienvenue dans Best Health",
            type: "success",
            visibilityTime: 4000,
          });
        },
        onError: async (error) => {
          console.log("Connexion Google echouee");
          setIsgoogle(false);
          Toast.show({
            text1: "Connexion echouee",
            text2: "veuillez reessayer",
            type: "error",
            visibilityTime: 4000,
          });
          return;
        },
      }
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1abc9c" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardContainer}
      >
        <View style={styles.formContainer}>
          {/* Logo/Icon */}
          <View style={styles.logoContainer}>
            <View style={styles.logoCircle}>
              <Ionicons name="person" size={50} color="#1abc9c" />
            </View>
          </View>

          {/* Title */}
          <Text style={styles.title}>Bienvenue</Text>
          <Text style={styles.subtitle}>Connectez-vous à votre compte</Text>

          {/* Google Sign In Button */}
          <TouchableOpacity
            style={[styles.googleButton, isLoading && styles.buttonDisabled]}
            onPress={handleLoginGoogle}
            disabled={isLoading}
          >
            <View style={styles.googleButtonContent}>
              <Ionicons
                name="logo-google"
                size={20}
                color="#DB4437"
                style={styles.googleIcon}
              />
              <Text style={styles.googleButtonText}>
                {isgoogle ? "Connexion..." : "Se connecter avec Google"}
              </Text>
            </View>
          </TouchableOpacity>

          {/* Divider */}
          <View style={styles.dividerContainer}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>ou</Text>
            <View style={styles.dividerLine} />
          </View>

          {/* Email Input */}
          <View style={styles.inputContainer}>
            <Ionicons
              name="mail"
              size={20}
              color="rgba(255,255,255,0.8)"
              style={styles.inputIcon}
            />
            <TextInput
              value={email}
              onChangeText={setEmail}
              style={styles.textInput}
              placeholder="Adresse email"
              placeholderTextColor="rgba(255,255,255,0.6)"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
            />
          </View>

          {/* Password Input */}
          <View style={styles.inputContainer}>
            <Ionicons
              name="lock-closed"
              size={20}
              color="rgba(255,255,255,0.8)"
              style={styles.inputIcon}
            />
            <TextInput
              value={pwd}
              onChangeText={setPwd}
              style={[styles.textInput, styles.passwordInput]}
              placeholder="Mot de passe"
              placeholderTextColor="rgba(255,255,255,0.6)"
              secureTextEntry={!showPassword}
              autoCapitalize="none"
            />
            <TouchableOpacity
              onPress={() => setShowPassword(!showPassword)}
              style={styles.eyeIcon}
            >
              <Ionicons
                name={showPassword ? "eye" : "eye-off"}
                size={20}
                color="rgba(255,255,255,0.8)"
              />
            </TouchableOpacity>
          </View>

          {/* Forgot Password */}
          <TouchableOpacity style={styles.forgotPassword}>
            <Text style={styles.forgotPasswordText}>Mot de passe oublié ?</Text>
          </TouchableOpacity>

          {/* Sign In Button */}
          <TouchableOpacity
            style={[styles.signInButton, isLoading && styles.buttonDisabled]}
            onPress={SignInWithEmailAndPwd}
            disabled={isLoading}
          >
            <Text style={styles.buttonText}>
              {isLoading ? "Connexion..." : "Se connecter"}
            </Text>
          </TouchableOpacity>

          {/* Sign Up Link */}
          <View style={styles.signUpContainer}>
            <Text style={styles.signUpText}>Pas de compte ? </Text>
            <Link href="/auth/register/user" style={styles.link}>
              <Text style={styles.linkText}>S'inscrire</Text>
            </Link>
          </View>
        </View>
      </KeyboardAvoidingView>
      <Toast />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1abc9c",
  },

  keyboardContainer: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 30,
  },

  formContainer: {
    alignItems: "center",
    paddingVertical: 40,
  },

  logoContainer: {
    marginBottom: 30,
  },

  logoCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "rgba(255,255,255,0.3)",
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 5,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 18,
    color: "rgba(255,255,255,0.8)",
    marginBottom: 30,
    textAlign: "center",
  },

  googleButton: {
    backgroundColor: "rgba(255,255,255,0.95)",
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginBottom: 15,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 8,
  },

  googleButtonContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },

  googleIcon: {
    marginRight: 12,
  },

  googleButtonText: {
    color: "#333333",
    fontSize: 16,
    fontWeight: "600",
  },

  dividerContainer: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    marginVertical: 25,
    
  },

  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: "rgba(255,255,255,0.3)",
  },

  dividerText: {
    marginHorizontal: 20,
    color: "rgba(255,255,255,0.8)",
    fontSize: 16,
    fontWeight: "500",
  },

  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255,255,255,0.15)",
    borderRadius: 15,
    marginBottom: 20,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.2)",
    width: "100%",
  },

  inputIcon: {
    marginRight: 15,
  },

  textInput: {
    flex: 1,
    height: 55,
    fontSize: 16,
    color: "#ffffff",
    fontWeight: "500",
  },

  passwordInput: {
    paddingRight: 50,
  },

  eyeIcon: {
    position: "absolute",
    right: 20,
    padding: 5,
  },

  forgotPassword: {
    alignSelf: "flex-end",
    marginBottom: 30,
  },

  forgotPasswordText: {
    color: "rgba(255,255,255,0.9)",
    fontSize: 15,
    fontWeight: "600",
    textDecorationLine: "underline",
  },

  signInButton: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginBottom: 30,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.3)",
  },

  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  signUpContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  signUpText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 16,
  },

  link: {
    textDecorationLine: "none",
  },

  linkText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
});