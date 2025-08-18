import { StyleSheet } from "react-native";
import Home from "./home";
import "../global.css"
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const queryClient = new QueryClient();
export default function Index() {
  return (
    <QueryClientProvider client={queryClient}>
        <Home />
    </QueryClientProvider>
  );
}

export const styles = StyleSheet.create({
  container: {
    flex: 1, // Prend toute la hauteur de l'écran
    backgroundColor: "#50C878",
    alignItems: "center",
    justifyContent: "center",
  },
  primaryText: {
    fontWeight: "bold",
    color: "white",
    fontSize: 35,
    position: "relative",
    textAlign: "center",
    top: 2,
  },
});

//ios : 968923427866-92npden7u3hu3lad7h284fssj94llh5h.apps.googleusercontent.com
//android: 968923427866-qj1j51r2ers3n2b73q1ipbgtdfr6i4uh.apps.googleusercontent.com
