import React, { useState, useRef } from "react";
import {
  ScrollView,
  StyleSheet,
  Text,
  View,
  Dimensions,
  TouchableOpacity,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Platform,
  Image
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Img1 from "@/assets/images/m1.svg";
import Img2 from "@/assets/images/m4.svg";


const { width: screenWidth, height: screenHeight } = Dimensions.get("window");

export default function Home() {
  const [currentPage, setCurrentPage] = useState(0);
  const scrollViewRef = useRef<ScrollView>(null);
  const router = useRouter();

  const handleScroll = (event: NativeSyntheticEvent<NativeScrollEvent>) => {
    const contentOffset = event.nativeEvent.contentOffset;
    const currentIndex = Math.round(contentOffset.x / screenWidth);
    setCurrentPage(currentIndex);
  };

  const scrollToPage = (pageIndex: number) => {
    setCurrentPage(pageIndex);

    console.log(scrollViewRef?.current);
    scrollViewRef?.current?.scrollTo({
      x: pageIndex * screenWidth,
      animated: true,
    });

    if (Platform.OS === "web") {
      setTimeout(() => {}, 1);
    }
  };

  const handleStartPress = () => {
    router.push("/auth/login/user");
  };

  const renderDots = () => {
    return (
      <View style={homeStyle.dotsContainer}>
        {[0, 1, 2].map((index) => (
          <TouchableOpacity
            key={index}
            style={[
              homeStyle.dot,
              currentPage === index
                ? homeStyle.activeDot
                : homeStyle.inactiveDot,
            ]}
            onPress={() => scrollToPage(index)}
            activeOpacity={0.7}
          />
        ))}
      </View>
    );
  };

  const pages = [
    {
      title: "Prenez vos consultations sans vous déplacer",
      description:
        "Consultez vos médecins depuis chez vous en toute simplicité",
      color: "#4A90E2",
      gradientColors: ["#4A90E2", "#357ABD"],
    },
    {
      title: "Des soins de qualité à portée de main",
      description: "Accédez à des professionnels de santé qualifiés 24h/24",
      color: "#50C878",
      gradientColors: ["#50C878", "#3A9B5C"],
    },
    {
      title: "Commencez votre parcours santé",
      description:
        "Rejoignez des milliers d'utilisateurs qui font confiance à notre plateforme",
      color: "#FF6B6B",
      gradientColors: ["#FF6B6B", "#E55555"],
    },
  ];

  return (
    <View style={homeStyle.container}>
      <ScrollView
        ref={scrollViewRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onScroll={handleScroll}
        scrollEventThrottle={16}
        style={homeStyle.scrollView}
      >
        {pages.map((page, index) => (
          <View
            key={index}
            
            style={[
              homeStyle.page,
              { backgroundColor: page.gradientColors[0] },
            ]}
          >
            <SafeAreaView style={homeStyle.safeArea}>
              <View style={homeStyle.contentContainer}>
                {/* Header avec gradient */}
                <View style={[homeStyle.headerSection]}>
                  <Text style={homeStyle.primaryText}>{page.title}</Text>
                </View>

                {/* Section image */}
                <View style={homeStyle.imageSection}>
                  <View
                    style={[
                      homeStyle.imageContainer,
                      { backgroundColor: "rgba(255,255,255,0.1)" },
                    ]}
                  >
                    {index === 0 && (
                      <Img2
                        width={280}
                        height={280}
                        fill="rgba(255,255,255,0.9)"
                      />
                    )}
                    {index === 1 && (
                      <Image
                        source={require("@/assets/images/m4.svg")}
                        style={{ width: 200, height: 200 }} // Ajustez la taille selon vos besoins
                      />
                    )}
                    {index === 2 && (
                      <Img1
                        width={280}
                        height={280}
                        fill="rgba(255,255,255,0.9)"
                      />
                    )}
                  </View>
                </View>

                {/* Section description */}
                <View style={homeStyle.descriptionSection}>
                  <Text style={homeStyle.descriptionText}>
                    {page.description}
                  </Text>

                  {index === 2 && (
                    <TouchableOpacity
                      style={homeStyle.startButton}
                      onPress={handleStartPress}
                      activeOpacity={0.8}
                    >
                      <Text style={homeStyle.startButtonText}>Commencer</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>
            </SafeAreaView>
          </View>
        ))}
      </ScrollView>

      {/* Indicateurs de page */}
      <View style={homeStyle.indicatorWrapper}>{renderDots()}</View>
    </View>
  );
}

const homeStyle = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#4A90E2",
  },
  scrollView: {
    flex: 1,
  },
  page: {
    width: screenWidth,
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  contentContainer: {
    flex: 1,
    justifyContent: "space-between",
  },
  headerSection: {
    paddingTop: 60,
    paddingBottom: 40,
    paddingHorizontal: 30,
  },
  primaryText: {
    fontWeight: "800",
    color: "#FFFFFF",
    fontSize: 32,
    textAlign: "center",
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  imageSection: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 40,
  },
  imageContainer: {
    borderRadius: 150,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    elevation: 10,
  },
  descriptionSection: {
    paddingHorizontal: 30,
    paddingBottom: 40,
    alignItems: "center",
  },
  descriptionText: {
    fontSize: 18,
    color: "rgba(255,255,255,0.9)",
    textAlign: "center",
    lineHeight: 26,
    fontWeight: "500",
    marginBottom: 30,
    letterSpacing: 0.3,
  },
  startButton: {
    backgroundColor: "#FFFFFF",
    paddingHorizontal: 50,
    paddingVertical: 18,
    borderRadius: 30,
    marginBottom: 40,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 6,
    },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 10,
    minWidth: 200,
  },
  startButtonText: {
    color: "#4A90E2",
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    letterSpacing: 0.5,
  },
  indicatorWrapper: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(255,255,255,0.1)",
    paddingVertical: 20,
  },
  dotsContainer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },
  dot: {
    width: 14,
    height: 14,
    borderRadius: 7,
    marginHorizontal: 8,
    borderWidth: 2,
    borderColor: "rgba(255,255,255,0.3)",
  },
  activeDot: {
    backgroundColor: "#FFFFFF",
    borderColor: "#FFFFFF",
    transform: [{ scale: 1.3 }],
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 3,
    elevation: 5,
  },
  inactiveDot: {
    backgroundColor: "rgba(255,255,255,0.4)",
  },
});
