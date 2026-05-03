import { Button, Host } from "@expo/ui/swift-ui";
import { Link, useRouter } from "expo-router";
import { ActivityIndicator, StyleSheet, Text, View } from "react-native";

export default function Index() {

  const router = useRouter()

  return (
    <View style={styles.container}>
      <Text style={styles.helloWorldText}>Hello world!!!</Text>
      <Link href={"/about"}>Go to about screen</Link>
      <Host>
        <Button onPress={() => { router.push("/(tabs)/about") }} >
          <Text>Navigate</Text>
        </Button>
      </Host>
      <ActivityIndicator size={"large"} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },

  helloWorldText: {
    color: "red"
  }

});
