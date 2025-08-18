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
  Modal,
  FlatList,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { CAMEROON_CITIES } from "@/utils/city";
import { useMutation } from "@tanstack/react-query";
import axiosInstance from "@/utils/axios";

const { width } = Dimensions.get("window");

interface WorkspaceFormData {
  name: string;
  description: string;
  address: string;
  phone: string;
  city: string;
}

export default function Workspace() {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [showCityModal, setShowCityModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const handleCitySelect = (selectedCity: string) => {
    setCity(selectedCity);
    setShowCityModal(false);
  };

  const validateForm = (): boolean => {
    if (!name.trim()) {
      Alert.alert("Erreur", "Veuillez entrer le nom du workspace");
      return false;
    }

    if (!address.trim()) {
      Alert.alert("Erreur", "Veuillez entrer l'adresse du workspace");
      return false;
    }

    if (!phone.trim()) {
      Alert.alert("Erreur", "Veuillez entrer le numéro de téléphone");
      return false;
    }

    if (phone.trim().length < 8) {
      Alert.alert(
        "Erreur",
        "Le numéro de téléphone doit contenir au moins 8 chiffres"
      );
      return false;
    }

    if (!city.trim()) {
      Alert.alert("Erreur", "Veuillez sélectionner votre ville");
      return false;
    }

    return true;
  };

  const { mutate } = useMutation({
    mutationFn: async (workspace: WorkspaceFormData) => {
      const request = await axiosInstance.post(
        "/register/workspace",
        workspace
      );
      return request.data;
    },
    onSuccess: (response) => {
      console.log("Réponse complète:", response);
      Alert.alert("Succès", "Votre workspace a été enregistré avec succès", [
        {
          text: "OK",
          onPress: () => router.push("/dashboard"),
        },
      ]);
    },
    onError: (error) => {
      console.log("Erreur complète:", error);
      Alert.alert("Erreur", "Erreur veuillez réessayer", [
        {
          text: "Réessayer",
          onPress: () => router.replace("/"),
        },
      ]);
    },
  });

  const handleSubmit = async () => {
    if (isLoading) return;

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const formData: WorkspaceFormData = {
        name: name.trim(),
        description: description.trim(),
        address: address.trim(),
        phone: phone.trim(),
        city: city.trim(),
      };

      console.log("Données du workspace:", formData);
      mutate(formData);

      // Reset form
      setName("");
      setDescription("");
      setAddress("");
      setPhone("");
      setCity("");
    } catch (error) {
      console.error("Erreur lors de l'enregistrement:", error);
      Alert.alert("Erreur", "Une erreur est survenue lors de l'enregistrement");
    } finally {
      setIsLoading(false);
    }
  };

  const renderCityItem = ({ item }: { item: string }) => (
    <TouchableOpacity
      style={styles.listItem}
      onPress={() => handleCitySelect(item)}
      activeOpacity={0.7}
    >
      <Text style={styles.listItemText}>{item}</Text>
    </TouchableOpacity>
  );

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
                <Ionicons name="business" size={50} color="#1abc9c" />
              </View>
            </View>

            {/* Title */}
            <Text style={styles.title}>Création Workspace</Text>
            <Text style={styles.subtitle}>
              Créez votre espace de travail médical
            </Text>

            {/* Name Input */}
            <View style={styles.inputContainer}>
              <Ionicons
                name="business"
                size={20}
                color="rgba(255,255,255,0.8)"
                style={styles.inputIcon}
              />
              <TextInput
                value={name}
                onChangeText={setName}
                style={styles.textInput}
                placeholder="Nom du workspace"
                placeholderTextColor="rgba(255,255,255,0.6)"
                autoCapitalize="words"
                editable={!isLoading}
              />
            </View>

            {/* Description Input */}
            <View style={styles.inputContainer}>
              <Ionicons
                name="document-text"
                size={20}
                color="rgba(255,255,255,0.8)"
                style={styles.inputIcon}
              />
              <TextInput
                value={description}
                onChangeText={setDescription}
                multiline
                numberOfLines={4} // Nombre de lignes visibles
                style={styles.textInput}
                placeholder="Description (optionnel)"
                placeholderTextColor="rgba(255,255,255,0.6)"
                editable={!isLoading}
              />
            </View>

            {/* Address Input */}
            <View style={styles.inputContainer}>
              <Ionicons
                name="location"
                size={20}
                color="rgba(255,255,255,0.8)"
                style={styles.inputIcon}
              />
              <TextInput
                value={address}
                onChangeText={setAddress}
                style={styles.textInput}
                placeholder="Adresse"
                placeholderTextColor="rgba(255,255,255,0.6)"
                autoCapitalize="words"
                editable={!isLoading}
              />
            </View>

            {/* Phone Input */}
            <View style={styles.inputContainer}>
              <Ionicons
                name="call"
                size={20}
                color="rgba(255,255,255,0.8)"
                style={styles.inputIcon}
              />
              <TextInput
                value={phone}
                onChangeText={setPhone}
                style={styles.textInput}
                placeholder="Numéro de téléphone"
                placeholderTextColor="rgba(255,255,255,0.6)"
                keyboardType="phone-pad"
                editable={!isLoading}
              />
            </View>

            {/* City Selector */}
            <TouchableOpacity
              style={styles.inputContainer}
              onPress={() => setShowCityModal(true)}
              activeOpacity={0.7}
            >
              <Ionicons
                name="business"
                size={20}
                color="rgba(255,255,255,0.8)"
                style={styles.inputIcon}
              />
              <Text style={[styles.textInput, !city && styles.placeholderText]}>
                {city || "Sélectionner votre ville"}
              </Text>
              <Ionicons
                name="chevron-down"
                size={20}
                color="rgba(255,255,255,0.8)"
                style={styles.chevronIcon}
              />
            </TouchableOpacity>

            {/* Submit Button */}
            <TouchableOpacity
              style={[styles.submitButton, isLoading && styles.buttonDisabled]}
              onPress={handleSubmit}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>
                {isLoading ? "Enregistrement..." : "Créer le workspace"}
              </Text>
            </TouchableOpacity>

            {/* Back Link */}
            <TouchableOpacity
              style={styles.backContainer}
              onPress={() => router.back()}
            >
              <Ionicons
                name="arrow-back"
                size={20}
                color="rgba(255,255,255,0.8)"
              />
              <Text style={styles.backText}>Retour</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* City Selection Modal */}
      <Modal
        visible={showCityModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowCityModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Sélectionner votre ville</Text>
              <TouchableOpacity
                onPress={() => setShowCityModal(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>

            <FlatList
              data={CAMEROON_CITIES}
              renderItem={renderCityItem}
              keyExtractor={(item, index) => index.toString()}
              style={styles.list}
              showsVerticalScrollIndicator={false}
            />
          </View>
        </View>
      </Modal>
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
    minHeight: 55,
  },

  inputIcon: {
    marginRight: 15,
  },

  textInput: {
    flex: 1,
    fontSize: 16,
    color: "#ffffff",
    fontWeight: "500",
    paddingVertical: 18,
  },

  placeholderText: {
    color: "rgba(255,255,255,0.6)",
  },

  chevronIcon: {
    marginLeft: 10,
  },

  submitButton: {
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

  backContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 10,
  },

  backText: {
    color: "rgba(255,255,255,0.8)",
    fontSize: 16,
    marginLeft: 8,
    fontWeight: "500",
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
  },

  modalContainer: {
    backgroundColor: "#ffffff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: "70%",
  },

  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },

  closeButton: {
    padding: 5,
  },

  list: {
    paddingHorizontal: 20,
  },

  listItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },

  listItemText: {
    fontSize: 16,
    color: "#333",
    fontWeight: "500",
  },
});
