import { Ionicons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Animated,
  Dimensions,
} from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import Img1 from "@/assets/images/m1.svg";
import { useRouter } from "expo-router";

const { width } = Dimensions.get('window');

export default function Index() {
  const [menuVisible, setMenuVisible] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));
  const router = useRouter();
  const toggleMenu = () => {
    if (menuVisible) {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 200,
        useNativeDriver: true,
      }).start(() => setMenuVisible(false));
    } else {
      setMenuVisible(true);
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }).start();
    }
  };

  const MenuOption = ({ icon, title, onPress }: { icon: string, title: string, onPress: () => void }) => (
    <TouchableOpacity style={styles.menuOption} onPress={onPress} activeOpacity={0.7}>
      <Ionicons name={icon as any} size={20} color="#50C878" />
      <Text style={styles.menuOptionText}>{title}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header avec gradient */}
      <LinearGradient
        colors={['#50C878', '#45B36B']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <Text style={styles.logoText}>MyHealth</Text>
          <TouchableOpacity onPress={toggleMenu} style={styles.menuButton}>
            <Ionicons name="menu" size={28} color="white" />
          </TouchableOpacity>
        </View>
      </LinearGradient>

      {/* Menu déroulant */}
      {menuVisible && (
        <Animated.View style={[styles.menuOverlay, { opacity: fadeAnim }]}>
          <BlurView intensity={20} style={styles.menuContainer}>
            <MenuOption 
              icon="settings-outline" 
              title="Paramètres" 
              onPress={() => {
                toggleMenu();
                // Navigation vers paramètres
              }} 
            />
            <MenuOption 
              icon="chatbubble-outline" 
              title="Chat" 
              onPress={() => {
                toggleMenu();
                // Navigation vers chat
              }} 
            />
            <MenuOption 
              icon="person-outline" 
              title="Profil" 
              onPress={() => {
                toggleMenu();
                // Navigation vers profil
              }} 
            />
          </BlurView>
        </Animated.View>
      )}

      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Texte d'introduction */}
        <View style={styles.introSection}>
          <Text style={styles.introText}>
            MyHealth vous propose une expérience unique en santé digitale
          </Text>
          <Text style={styles.subIntroText}>
            Commencez dès maintenant en tant que :
          </Text>
        </View>

        {/* Section Patient */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Ionicons name="person" size={24} color="#50C878" />
            <Text style={styles.sectionTitle}>Patient</Text>
          </View>
          
          <View style={styles.cardContainer}>
            <View style={styles.imageContainer}>
              <Img1 width={280} height={200} />
            </View>
            
            <View style={styles.featuresList}>
              <View style={styles.featureItem}>
                <Ionicons name="chatbubble-ellipses" size={18} color="#50C878" />
                <Text style={styles.featureText}>
                  Discutez avec notre assistant intelligent
                </Text>
              </View>
              <View style={styles.featureItem}>
                <Ionicons name="medical" size={18} color="#50C878" />
                <Text style={styles.featureText}>
                  Obtenez des diagnostics personnalisés par IA ou spécialistes
                </Text>
              </View>
            </View>
            
            <TouchableOpacity style={styles.joinButton} activeOpacity={0.8} onPress={() => router.push("/auth/register/patient")}>
              <LinearGradient
                colors={['#50C878', '#45B36B']}
                style={styles.buttonGradient}
              >
                <Text style={styles.joinButtonText}>Rejoignez-nous</Text>
                <Ionicons name="arrow-forward" size={20} color="white" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>

        {/* Section Cabinet/Hôpital */}
        <View style={styles.sectionContainer}>
          <View style={styles.sectionHeader}>
            <Ionicons name="business" size={24} color="#50C878" />
            <Text style={styles.sectionTitle}>Cabinet ou Hôpital</Text>
          </View>
          
          <View style={styles.cardContainer}>
            <View style={styles.imageContainer}>
              <Img1 width={280} height={200} />
            </View>
            
            <View style={styles.featuresList}>
              <View style={styles.featureItem}>
                <Ionicons name="add-circle" size={18} color="#50C878" />
                <Text style={styles.featureText}>
                  Enregistrez votre cabinet et vos médecins
                </Text>
              </View>
              <View style={styles.featureItem}>
                <Ionicons name="calendar" size={18} color="#50C878" />
                <Text style={styles.featureText}>
                  Gérez les rendez-vous selon vos disponibilités
                </Text>
              </View>
              <View style={styles.featureItem}>
                <Ionicons name="shield-checkmark" size={18} color="#50C878" />
                <Text style={styles.featureText}>
                  Renforcez vos diagnostics avec notre IA
                </Text>
              </View>
            </View>
            
            <TouchableOpacity style={styles.joinButton} activeOpacity={0.8} onPress={() => router.push("/auth/register/workspace")}>
              <LinearGradient
                colors={['#50C878', '#45B36B']}
                style={styles.buttonGradient}
              >
                <Text style={styles.joinButtonText}>Rejoignez-nous</Text>
                <Ionicons name="arrow-forward" size={20} color="white" />
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0FDF4',
  },

  header: {
    paddingTop: 10,
    paddingBottom: 15,
    paddingHorizontal: 20,
  },

  headerContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    letterSpacing: 0.5,
  },

  menuButton: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },

  menuOverlay: {
    position: 'absolute',
    top: 80,
    right: 20,
    zIndex: 1000,
    borderRadius: 12,
    overflow: 'hidden',
  },

  menuContainer: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 12,
    padding: 8,
    minWidth: 150,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },

  menuOption: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
  },

  menuOptionText: {
    marginLeft: 12,
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },

  scrollView: {
    flex: 1,
    paddingHorizontal: 20,
  },

  introSection: {
    alignItems: 'center',
    paddingVertical: 30,
  },

  introText: {
    fontSize: 26,
    fontWeight: '700',
    textAlign: 'center',
    color: '#2C3E50',
    lineHeight: 36,
    marginBottom: 12,
  },

  subIntroText: {
    fontSize: 18,
    color: '#7F8C8D',
    textAlign: 'center',
    fontWeight: '500',
  },

  sectionContainer: {
    marginBottom: 40,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2C3E50',
    marginLeft: 10,
  },

  cardContainer: {
    backgroundColor: 'white',
    borderRadius: 20,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 6,
  },

  imageContainer: {
    alignItems: 'center',
    marginBottom: 24,
    backgroundColor: '#F0FDF4',
    borderRadius: 16,
    paddingVertical: 20,
  },

  featuresList: {
    marginBottom: 24,
  },

  featureItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
    paddingLeft: 8,
  },

  featureText: {
    fontSize: 16,
    color: '#4A5568',
    marginLeft: 12,
    flex: 1,
    lineHeight: 22,
    fontWeight: '500',
  },

  joinButton: {
    borderRadius: 25,
    overflow: 'hidden',
    shadowColor: '#50C878',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },

  buttonGradient: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    paddingHorizontal: 24,
    gap: 8,
  },

  joinButtonText: {
    fontSize: 18,
    fontWeight: '700',
    color: 'white',
    letterSpacing: 0.5,
  },
});