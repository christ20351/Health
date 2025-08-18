import { Link, useNavigation } from "expo-router";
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
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Toast from "react-native-toast-message";
import { authClient } from "@/utils/auth-client";
import { useRouter } from "expo-router";
import axios from "axios";

const { width } = Dimensions.get("window");

interface UserRegisterI {
  name: string;
  email: string;
  password: string;
}

export default function User() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [pwd, setPwd] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);

  const router = useRouter();

  const isValidEmail = (email: string): boolean => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validateForm = (): boolean => {
    if (!name.trim() || !email.trim() || !pwd.trim()) {
      Alert.alert("Erreur", "Veuillez remplir tous les champs");
      return false;
    }

    if (!isValidEmail(email)) {
      Alert.alert("Erreur", "Veuillez entrer un email valide");
      return false;
    }

    if (pwd.length < 8) {
      Alert.alert(
        "Erreur",
        "Le mot de passe doit contenir au moins 8 caractères"
      );
      return false;
    }

    return true;
  };

  const SignUpWithEmailAndPwd = async () => {
    if (isLoading) return;

    if (!validateForm()) return;
    // axios.get("https://3af0428891c6.ngrok-free.app")
    setIsLoading(true);
    try {
      const userData: UserRegisterI = {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        password: pwd.trim(),
      };

      await authClient.signUp.email(userData, {
        onError: (ctx) => {
          console.error("Registration error:", ctx.error);
          Alert.alert(
            "Erreur d'inscription",
            ctx.error?.message || "Une erreur est survenue, veuillez réessayer"
          );
        },
        onSuccess: (response) => {
          Toast.show({
            text1: "Compte créé avec succès",
            text2: "Vérifiez votre email pour activer votre compte",
            type: "success",
            visibilityTime: 4000,
          });

          // Reset form
          setName("");
          setEmail("");
          setPwd("");

          // Navigate to login
          router.push({pathname:"/auth/register/sendEmailVerified" , params:{email}});
        },
      });
    } catch (error) {
      console.error("Unexpected error:", error);
      Alert.alert("Erreur", "Une erreur inattendue s'est produite");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    if (isGoogleLoading) return;

    setIsGoogleLoading(true);

    try {
      await authClient.signIn.social(
        {
          provider: "google",
          callbackURL: "http://localhost:8081/dashboard",
        },
        {
          onSuccess: (response) => {
            Toast.show({
              text1: "Inscription réussie",
              text2: "Bienvenue dans Best Health",
              type: "success",
              visibilityTime: 4000,
            });
          },
          onError: (error) => {
            console.error("Google signup error:", error);
            Toast.show({
              text1: "Inscription échouée",
              text2: "Veuillez réessayer",
              type: "error",
              visibilityTime: 4000,
            });
          },
        }
      );
    } catch (error) {
      console.error("Google signup unexpected error:", error);
      Toast.show({
        text1: "Erreur",
        text2: "Une erreur inattendue s'est produite",
        type: "error",
        visibilityTime: 4000,
      });
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const isAnyLoading = isLoading || isGoogleLoading;

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1abc9c" />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboardContainer}
      >
        <ScrollView
          contentContainerStyle={styles.scrollContainer}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <View style={styles.formContainer}>
            {/* Logo/Icon */}
            <View style={styles.logoContainer}>
              <View style={styles.logoCircle}>
                <Ionicons name="person-add" size={50} color="#1abc9c" />
              </View>
            </View>

            {/* Title */}
            <Text style={styles.title}>Créer un compte</Text>
            <Text style={styles.subtitle}>
              Rejoignez Best Health dès aujourd'hui
            </Text>

            {/* Google Sign Up Button */}
            <TouchableOpacity
              style={[
                styles.googleButton,
                isAnyLoading && styles.buttonDisabled,
              ]}
              onPress={handleGoogleSignUp}
              disabled={isAnyLoading}
              activeOpacity={0.8}
            >
              <View style={styles.googleButtonContent}>
                <Ionicons
                  name="logo-google"
                  size={20}
                  color="#DB4437"
                  style={styles.googleIcon}
                />
                <Text style={styles.googleButtonText}>
                  {isGoogleLoading ? "Connexion..." : "Créer avec Google"}
                </Text>
              </View>
            </TouchableOpacity>

            {/* Divider */}
            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.dividerText}>ou</Text>
              <View style={styles.dividerLine} />
            </View>

            {/* Name Input */}
            <View style={styles.inputContainer}>
              <Ionicons
                name="person"
                size={20}
                color="rgba(255,255,255,0.8)"
                style={styles.inputIcon}
              />
              <TextInput
                value={name}
                onChangeText={setName}
                style={styles.textInput}
                placeholder="Nom complet"
                placeholderTextColor="rgba(255,255,255,0.6)"
                autoCapitalize="words"
                editable={!isAnyLoading}
              />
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
                editable={!isAnyLoading}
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
                placeholder="Mot de passe "
                placeholderTextColor="rgba(255,255,255,0.6)"
                secureTextEntry={!showPassword}
                autoCapitalize="none"
                editable={!isAnyLoading}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
                disabled={isAnyLoading}
              >
                <Ionicons
                  name={showPassword ? "eye" : "eye-off"}
                  size={20}
                  color="rgba(255,255,255,0.8)"
                />
              </TouchableOpacity>
            </View>

            {/* Terms and Conditions */}
            <View style={styles.termsContainer}>
              <Text style={styles.termsText}>
                En créant un compte, vous acceptez nos{" "}
                <Text style={styles.termsLink}>Conditions d'utilisation</Text>{" "}
                et notre{" "}
                <Text style={styles.termsLink}>
                  Politique de confidentialité
                </Text>
              </Text>
            </View>

            {/* Sign Up Button */}
            <TouchableOpacity
              style={[
                styles.signUpButton,
                isAnyLoading && styles.buttonDisabled,
              ]}
              onPress={SignUpWithEmailAndPwd}
              disabled={isAnyLoading}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>
                {isLoading ? "Création en cours..." : "Créer mon compte"}
              </Text>
            </TouchableOpacity>

            {/* Sign In Link */}
            <View style={styles.signInContainer}>
              <Text style={styles.signInText}>Déjà un compte ? </Text>
              <Link href="/auth/login/user" style={styles.link}>
                <Text style={styles.linkText}>Se connecter</Text>
              </Link>
            </View>
          </View>
        </ScrollView>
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
  },

  scrollContainer: {
    flexGrow: 1,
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
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "rgba(255,255,255,0.15)",
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.3)",
  },

  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#ffffff",
    marginBottom: 8,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 18,
    color: "rgba(255,255,255,0.8)",
    marginBottom: 40,
    textAlign: "center",
  },

  googleButton: {
    backgroundColor: "rgba(255,255,255,0.95)",
    paddingVertical: 16,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginBottom: 25,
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

  termsContainer: {
    marginBottom: 30,
    paddingHorizontal: 10,
  },

  termsText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 14,
    textAlign: "center",
    lineHeight: 20,
  },

  termsLink: {
    color: "#ffffff",
    fontWeight: "600",
    textDecorationLine: "underline",
  },

  signUpButton: {
    backgroundColor: "rgba(255,255,255,0.2)",
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginBottom: 30,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.3)",
    position: "relative",
    bottom: 15,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  signInContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  signInText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 16,
    position: "relative",
    bottom: 15,
  },

  link: {
    textDecorationLine: "none",
    position: "relative",
    bottom: 15,
  },

  linkText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "bold",
    textDecorationLine: "underline",
  },
});
