import React, { useState } from 'react';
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
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { CAMEROON_CITIES } from '@/utils/city';
import { months } from '@/utils/months';
import { useMutation } from '@tanstack/react-query';
import axiosInstance from '@/utils/axios';
import Toast from 'react-native-toast-message';

const { width } = Dimensions.get('window');



interface PatientFormData {
  birthday: Date;
  placeOfBirth: string;
  city: string;
  age: number;
}

export default function Patient() {
  const [birthday, setBirthday] = useState(new Date());
  const [placeOfBirth, setPlaceOfBirth] = useState('');
  const [value, setValue] = useState(true);

  const [city, setCity] = useState('');
  const [age, setAge] = useState('');
  const [showDateModal, setShowDateModal] = useState(false);
  const [showCityModal, setShowCityModal] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  
  // Date picker states
  const [selectedDay, setSelectedDay] = useState(birthday.getDate());
  const [selectedMonth, setSelectedMonth] = useState(birthday.getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(birthday.getFullYear());

  const router = useRouter();

  const calculateAge = (birthDate: Date): number => {
    const today = new Date();
    let calculatedAge = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      calculatedAge--;
    }
    
    return calculatedAge;
  };
  console.log(calculateAge)

  const handleDateConfirm = () => {
    const newDate = new Date(selectedYear, selectedMonth - 1, selectedDay);
    setValue(false)
    setBirthday(newDate);
    const calculatedAge = calculateAge(newDate);
    setAge(calculatedAge.toString());
    setShowDateModal(false);
  };

  {/** get  the  number of days of one month */}
  const getDaysInMonth = (month: number, year: number): number[] => {
    const daysInMonth = new Date(year, month, 0).getDate();
    return Array.from({ length: daysInMonth }, (_, i) => i + 1);
  };

  {/** get All years < 2025 */}
  const getYears = (): number[] => {
    const currentYear = new Date().getFullYear();
    const years = [];
    for (let year = currentYear; year >= 1900; year--) {
      years.push(year);
    }
    return years;
  };


  const handleCitySelect = (selectedCity: string) => {
    setCity(selectedCity);
    setShowCityModal(false);
  };

  const validateForm = (): boolean => {
    if (!placeOfBirth.trim()) {
      Alert.alert('Erreur', 'Veuillez entrer votre lieu de naissance');
      return false;
    }

    if (!city.trim()) {
      Alert.alert('Erreur', 'Veuillez sélectionner votre ville');
      return false;
    }

    if (!age.trim() || isNaN(Number(age)) || Number(age) < 0) {
      Alert.alert('Erreur', 'Veuillez entrer un âge valide');
      return false;
    }

    return true;
  };

  const {mutate} = useMutation({
    mutationFn: async (user: PatientFormData) => {
      const request = await axiosInstance.post('/register/patient', user);
      return request.data;
    },
    onSuccess: (response) => {
      console.log("Réponse complète:", response);
      Alert.alert(
        'Succès',
        'Vos informations ont été enregistrées avec succès',
        [
          {
            text: 'OK',
            onPress: () => router.push("/"),
          },
        ]
      );
    },
    onError: (error) => {
      console.log("Erreur complète:", error);
     Alert.alert(
        'Erreur',
        'Erreur veuillez reessayer',
        [
          {
            text: 'Reessayer',
            onPress: () => router.replace('/'),
          },
        ]
      );
    },
  });

  const handleSubmit = async () => {
    if (isLoading) return;

    if (!validateForm()) return;

    setIsLoading(true);

    try {
      const formData: PatientFormData = {
        birthday: birthday,
        placeOfBirth: placeOfBirth.trim(),
        city: city.trim(),
        age: Number(age),
      };

      // Ici vous pouvez ajouter l'appel API pour enregistrer les données du patient
      console.log('Données du patient:', formData);
      mutate(formData)

      // Reset form
      setBirthday(new Date());
      setPlaceOfBirth('');
      setCity('');
      setAge('');
    } catch (error) {
      console.error('Erreur lors de l\'enregistrement:', error);
      Alert.alert('Erreur', 'Une erreur est survenue lors de l\'enregistrement');
    } finally {
      setIsLoading(false);
    }
  };

  const formatDate = (date: Date): string => {
    return date.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
  };

  const renderCityItem = ({ item }: { item: string }) => (
    <TouchableOpacity
      style={styles.cityItem}
      onPress={() => handleCitySelect(item)}
      activeOpacity={0.7}
    >
      <Text style={styles.cityItemText}>{item}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#1abc9c" />

      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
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
            <Text style={styles.title}>Informations Patient</Text>
            <Text style={styles.subtitle}>
              Complétez votre profil pour continuer
            </Text>

            {/* Birthday Input */}
            <TouchableOpacity
              style={styles.inputContainer}
              onPress={() => setShowDateModal(true)}
              activeOpacity={0.7}
            >
              <Ionicons
                name="calendar"
                size={20}
                color="rgba(255,255,255,0.8)"
                style={styles.inputIcon}
              />
              <Text style={styles.dateText}>
                {value ? "votre date de naissance": formatDate(birthday)}
              </Text>
              <Ionicons
                name="chevron-down"
                size={20}
                color="rgba(255,255,255,0.8)"
                style={styles.chevronIcon}
              />
            </TouchableOpacity>

            {/* Place of Birth Input */}
            <View style={styles.inputContainer}>
              <Ionicons
                name="location"
                size={20}
                color="rgba(255,255,255,0.8)"
                style={styles.inputIcon}
              />
              <TextInput
                value={placeOfBirth}
                onChangeText={setPlaceOfBirth}
                style={styles.textInput}
                placeholder="Lieu de naissance"
                placeholderTextColor="rgba(255,255,255,0.6)"
                autoCapitalize="words"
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
                {city || 'Sélectionner votre ville'}
              </Text>
              <Ionicons
                name="chevron-down"
                size={20}
                color="rgba(255,255,255,0.8)"
                style={styles.chevronIcon}
              />
            </TouchableOpacity>

            {/* Age Input */}
            <View style={styles.inputContainer}>
              <Ionicons
                name="time"
                size={20}
                color="rgba(255,255,255,0.8)"
                style={styles.inputIcon}
              />
              <TextInput
                value={age}
                onChangeText={setAge}
                style={styles.textInput}
                placeholder="Âge"
                placeholderTextColor="rgba(255,255,255,0.6)"
                keyboardType="numeric"
                editable={!isLoading}
              />
            </View>

            {/* Submit Button */}
            <TouchableOpacity
              style={[
                styles.submitButton,
                isLoading && styles.buttonDisabled,
              ]}
              onPress={handleSubmit}
              disabled={isLoading}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>
                {isLoading ? 'Enregistrement...' : 'Enregistrer mes informations'}
              </Text>
            </TouchableOpacity>

            {/* Back Link */}
            <TouchableOpacity
              style={styles.backContainer}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={20} color="rgba(255,255,255,0.8)" />
              <Text style={styles.backText}>Retour</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Date Picker Modal */}
      <Modal
        visible={showDateModal}
        transparent={true}
        animationType="slide"
        onRequestClose={() => setShowDateModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Sélectionner votre date de naissance</Text>
              <TouchableOpacity
                onPress={() => setShowDateModal(false)}
                style={styles.closeButton}
              >
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            
            <View style={styles.datePickerContainer}>
              <View style={styles.pickerColumn}>
                <Text style={styles.pickerLabel}>Jour</Text>
                <ScrollView style={styles.pickerScroll} showsVerticalScrollIndicator={false}>
                  {getDaysInMonth(selectedMonth, selectedYear).map((day) => (
                    <TouchableOpacity
                      key={day}
                      style={[
                        styles.pickerItem,
                        selectedDay === day && styles.selectedPickerItem,
                      ]}
                      onPress={() => setSelectedDay(day)}
                    >
                      <Text
                        style={[
                          styles.pickerItemText,
                          selectedDay === day && styles.selectedPickerItemText,
                        ]}
                      >
                        {day}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              <View style={styles.pickerColumn}>
                <Text style={styles.pickerLabel}>Mois</Text>
                <ScrollView style={styles.pickerScroll} showsVerticalScrollIndicator={false}>
                  {months.map((month) => (
                    <TouchableOpacity
                      key={month.value}
                      style={[
                        styles.pickerItem,
                        selectedMonth === month.value && styles.selectedPickerItem,
                      ]}
                      onPress={() => setSelectedMonth(month.value)}
                    >
                      <Text
                        style={[
                          styles.pickerItemText,
                          selectedMonth === month.value && styles.selectedPickerItemText,
                        ]}
                      >
                        {month.label}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>

              <View style={styles.pickerColumn}>
                <Text style={styles.pickerLabel}>Année</Text>
                <ScrollView style={styles.pickerScroll} showsVerticalScrollIndicator={false}>
                  {getYears().map((year) => (
                    <TouchableOpacity
                      key={year}
                      style={[
                        styles.pickerItem,
                        selectedYear === year && styles.selectedPickerItem,
                      ]}
                      onPress={() => setSelectedYear(year)}
                    >
                      <Text
                        style={[
                          styles.pickerItemText,
                          selectedYear === year && styles.selectedPickerItemText,
                        ]}
                      >
                        {year}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </ScrollView>
              </View>
            </View>

            <TouchableOpacity
              style={styles.confirmButton}
              onPress={handleDateConfirm}
            >
              <Text style={styles.confirmButtonText}>Confirmer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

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
              style={styles.cityList}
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
    backgroundColor: '#1abc9c',
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 30,
  },

  formContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },

  logoContainer: {
    marginBottom: 30,
  },

  logoCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(255,255,255,0.15)',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },

  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#ffffff',
    marginBottom: 8,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 18,
    color: 'rgba(255,255,255,0.8)',
    marginBottom: 40,
    textAlign: 'center',
  },

  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.15)',
    borderRadius: 15,
    marginBottom: 20,
    paddingHorizontal: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    width: '100%',
    minHeight: 55,
  },

  inputIcon: {
    marginRight: 15,
  },

  textInput: {
    flex: 1,
    height: 55,
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '500',
  },

  dateText: {
    flex: 1,
    fontSize: 16,
    color: '#ffffff',
    fontWeight: '500',
    paddingVertical: 18,
  },

  placeholderText: {
    color: 'rgba(255,255,255,0.6)',
  },

  chevronIcon: {
    marginLeft: 10,
  },

  submitButton: {
    backgroundColor: 'rgba(255,255,255,0.2)',
    paddingVertical: 18,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginBottom: 30,
    borderWidth: 2,
    borderColor: 'rgba(255,255,255,0.3)',
  },

  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  backContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
  },

  backText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 16,
    marginLeft: 8,
    fontWeight: '500',
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },

  modalContainer: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    maxHeight: '70%',
  },

  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },

  closeButton: {
    padding: 5,
  },

  cityList: {
    paddingHorizontal: 20,
  },

  cityItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },

  cityItemText: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },

  // Date Picker Styles
  datePickerContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingVertical: 20,
  },

  pickerColumn: {
    flex: 1,
    marginHorizontal: 5,
  },

  pickerLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 10,
  },

  pickerScroll: {
    maxHeight: 150,
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
  },

  pickerItem: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },

  selectedPickerItem: {
    backgroundColor: '#1abc9c',
  },

  pickerItemText: {
    fontSize: 14,
    color: '#333',
  },

  selectedPickerItemText: {
    color: '#ffffff',
    fontWeight: 'bold',
  },

  confirmButton: {
    backgroundColor: '#1abc9c',
    marginHorizontal: 20,
    marginBottom: 20,
    paddingVertical: 15,
    borderRadius: 10,
    alignItems: 'center',
  },

  confirmButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
