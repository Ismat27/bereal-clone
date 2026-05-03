import { Stack, useRouter } from "expo-router";
import { useEffect } from "react";
import { AuthProvider } from "../context/AuthContext";

export default function RootLayout() {

  let isAuth = false
  let route = useRouter()

  useEffect(() => {
    if (!isAuth) {
      route.replace("/(auth)/login")
    } else {
      route.replace("/(tabs)")
    }
  }, [])

  return (
    <AuthProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: "cornflowerblue" },
          headerTintColor: "white",
          animation: "slide_from_right",
          headerShown: false
        }}
      >
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="(auth)" />
        {/* <Stack.Screen name="about" options={{ title: "About" }} /> */}
      </Stack>
    </AuthProvider>
  );
}
