import { Stack, useRouter, useSegments } from "expo-router";
import { useEffect } from "react";
import { ActivityIndicator, View } from "react-native";
import { AuthProvider, useAuth } from "../context/AuthContext";


function RouteGuard() {
  const { user, isLoading } = useAuth()

  const router = useRouter()
  const segments = useSegments()

  const isInAuthGroup = segments[0] == "(auth)";
  const isInTabGroup = segments[0] == "(tabs)"

  useEffect(() => {
    if (isLoading) return;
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


  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: "white" }}>
        <ActivityIndicator size="large" color="#000000" />
      </View>
    )
  }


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
