import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import * as Linking from "expo-linking";
import { Stack, useRouter } from "expo-router";

const queryClient = new QueryClient();

export default function RootLayout() {
  const router = useRouter();

  useEffect(() => {
    // Gérer les deep links entrants
    const handleDeepLink = (url: string) => {
      console.log("Deep link reçu:", url);
      
      if (url.includes("auth=success")) {
        // Redirection après authentification Google réussie
        router.push("/home");
      } else if (url.includes("verified=true")) {
        // Redirection après vérification d'email
        router.push("/home");
      } else if (url.includes("signup=success")) {
        // Redirection après inscription Google
        router.push("/auth/login/user");
      } else if (url.includes("error=")) {
        // Gestion des erreurs
        router.push("/auth/login/user");
      }
    };

    // Écouter les deep links
    const subscription = Linking.addEventListener("url", ({ url }) => {
      handleDeepLink(url);
    });

    // Vérifier s'il y a un deep link initial
    Linking.getInitialURL().then((url) => {
      if (url) {
        handleDeepLink(url);
      }
    });

    return () => {
      subscription?.remove();
    };
  }, [router]);

  return (
    <QueryClientProvider client={queryClient}>
      <Stack 
        screenOptions={{
          headerShown: false,
          orientation: "default"
        }}
      />
    </QueryClientProvider>
  );
}
