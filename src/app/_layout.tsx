import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { AuthProvider, useAuth } from "../context/AuthContext";


function RouteGuard() {
  const { user } = useAuth()

  const router = useRouter()
  const segments = useSegments()

  const isInAuthGroup = segments[0] == "(auth)";
  const isInTabGroup = segments[0] == "(tabs)"

  useEffect(() => {
    if (!user) {
      if (!isInAuthGroup) {
        router.replace("/(auth)/login")
      }
    } else {
      if (!isInTabGroup) {
        router.replace("/(tabs)")
      }
    }
  }, [user, router, isInAuthGroup, isInTabGroup])



  return (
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
    </Stack>
  );
}

export default function RootLayout() {

  return (
    <AuthProvider>
      <RouteGuard />
    </AuthProvider>
  );
}
