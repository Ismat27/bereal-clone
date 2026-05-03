import { useAuth } from "@/context/AuthContext";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function LoginScreen() {

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    let router = useRouter()
    const { signIn } = useAuth()

    const handleSignIn = async () => {
        if (!email || !password) {
            Alert.alert("Enter email and password")
            return
        }
        try {
            setIsLoading(true)
            await signIn(email, password)
            router.replace("/(tabs)")
        } catch (error: any) {
            const message = error.message || "Login failed"
            Alert.alert(message)
            console.error("Login error", error)
        } finally {
            setIsLoading(false)
        }
    }



    return (
        < SafeAreaView edges={["top", "bottom"]} style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Welcome back</Text>
                <Text style={styles.subTitle}>Sign in to continue</Text>
                <View style={styles.form}>
                    <TextInput
                        placeholder="Enter email"
                        autoComplete="email"
                        keyboardType="email-address"
                        placeholderTextColor={"999"}
                        autoCapitalize="none"
                        value={email}
                        onChangeText={setEmail}
                        style={styles.input}
                    />
                    <TextInput
                        placeholder="Enter password"
                        autoComplete="email"
                        placeholderTextColor={"999"}
                        autoCapitalize="none"
                        secureTextEntry
                        value={password}
                        onChangeText={setPassword}
                        style={styles.input}
                    />
                    <TouchableOpacity
                        style={[styles.button, isLoading && { opacity: 0.6 }]}
                        disabled={isLoading}
                        onPress={handleSignIn}
                    >
                        {
                            isLoading ? (<ActivityIndicator size={24} color={"#fff"} />) :
                                (
                                    <Text style={styles.buttonText}>Login</Text>
                                )
                        }
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.linkButton} onPress={() => { router.push("/(auth)/signup") }}>
                        <Text>Don't have an account? <Text style={styles.linkButtonTextBold}>sign up</Text></Text>
                    </TouchableOpacity>
                </View>
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
    },

    content: {
        flex: 1,
        justifyContent: "center",
        padding: 24
    },
    title: {
        fontSize: 32,
        fontWeight: "bold",
        marginBottom: 8
    },
    subTitle: {
        fontSize: 16,
        marginBottom: 16,
        color: "#666"
    },
    form: {
        width: "100%"
    },
    input: {
        backgroundColor: "f5f5f5",
        borderColor: "e0e0e0",
        borderRadius: 12,
        padding: 16,
        borderWidth: 1,
        marginBottom: 16,
        fontSize: 16
    },
    button: {
        alignItems: "center",
        padding: 16,
        backgroundColor: "#000",
        borderRadius: 12,
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600"
    },
    linkButton: {
        alignItems: "center",
        marginTop: 24,
        color: "666"
    },
    linkButtonTextBold: {
        fontWeight: "600",
        color: "#000"
    }

});
