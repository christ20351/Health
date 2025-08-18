import { Platform } from "react-native";
import Constants from "expo-constants";

export const AuthConfig = {
  // URL de base pour l'authentification
  getBaseURL: () => {
    if (Platform.OS === 'web') {
      return "http://localhost:5000";
    }
    
    // Pour le développement mobile, utilisez votre URL ngrok
    if (__DEV__) {
      return "https://beb7186f9bd0.ngrok-free.app";
    }
    
    // Pour la production, remplacez par votre URL de production
    return "https://your-production-url.com";
  },
  
  // Configuration des headers pour ngrok
  getHeaders: () => ({
    "ngrok-skip-browser-warning": "true",
    "Content-Type": "application/json",
  }),
  
  // Configuration du scheme pour les deep links
  scheme: "health",
  
  // Préfixe pour le stockage local
  storagePrefix: "health",
};