import { authClient } from "@/utils/auth-client";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useSearchParams } from "expo-router/build/hooks";
import React from "react";
import {
  Alert,
  Button,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import Img3 from "@/assets/images/m5.svg";

export default function SendEmailVerified() {
  const router = useRouter();
  const params = useSearchParams();
  const email = params.get("email");
  console.log(email);
  const verifiedEmail = async () =>
    await authClient.sendVerificationEmail(
      {
        email: email || "",
        callbackURL: "http://localhost:8081/auth/login/user",
      },
      {
        onSuccess: () => {
          console.log("success email verification");
          Alert.alert("Message", "un email de verifiaction vous a ete envoye");
        },
        onError: () => {
          console.log("error email verification");
          Alert.alert("email deja verifiee");
          router.replace("/");
        },
      }
    );
  //colors={["#50sC878", "#45B36B"]}
  return (
    <View style={styles.flex}>
      <View style={styles.container}>
        <Img3 width={280} height={280} fill="rgba(255,255,255,0.9)" />
        <Text style={styles.title}>
          Nous vous avon envoye un email de verfication , verifiez votre mail.
        </Text>

        <TouchableOpacity
          activeOpacity={0.8}
          onPress={verifiedEmail}
          style={styles.startButton}
        >
          <Text style={styles.button}>Reessayer</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#50sC878",
  },

  container: {
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    width: 500,
    height: 500,
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 70,
  },

  startButton: {
    backgroundColor: "#45B36B",
    borderRadius: 25,
    marginBottom: 40,
    width: 200,
    height: 50,
    paddingTop: 5,
    paddingLeft: 5,
    paddingRight: 5,
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 20,
  },

  title: {
    fontSize: 30,
    color: "gray",
    textAlign: "center",
  },
  
  button: {
    fontSize: 20,
    color: "white",
    textAlign: "center",
  },
});
