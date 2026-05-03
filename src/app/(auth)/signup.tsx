import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../../context/AuthContext";

export default function SignUpScreen() {

    const { signUp } = useAuth()
    let router = useRouter()

    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [isLoading, setIsLoading] = useState(false)

    const handleSignUp = async () => {
        if (isLoading) return;

        const trimmedEmail = email.trim();
        const trimmedPassword = password.trim();

        // Basic empty check
        if (!trimmedEmail || !trimmedPassword) {
            Alert.alert("Error", "Enter email and password");
            return;
        }

        // Email format check
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(trimmedEmail)) {
            Alert.alert("Error", "Enter a valid email address");
            return;
        }

        if (trimmedPassword.length < 6) {
            Alert.alert("Error", "Password must be at least 6 characters");
            return;
        }

        // const hasLetter = /[A-Za-z]/.test(trimmedPassword);
        // const hasNumber = /\d/.test(trimmedPassword);

        // if (!hasLetter || !hasNumber) {
        //     Alert.alert("Error", "Password must contain letters and numbers");
        //     return;
        // }

        setIsLoading(true);

        try {
            await signUp(trimmedEmail, trimmedPassword);
            router.push("/(auth)/onboarding")
            console.log("Sign up successful");
        } catch (error: any) {
            const message =
                error?.message || "Sign up failed, please try again";
            Alert.alert("Error", message);
            console.error(message, error)
        } finally {
            setIsLoading(false);
        }
    };

    return (
        < SafeAreaView edges={["top", "bottom"]} style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Create an Account</Text>
                <Text style={styles.subTitle}>Sign up to get started</Text>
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
                        style={[
                            styles.button,
                            isLoading && { opacity: 0.6 }
                        ]}
                        onPress={handleSignUp}
                        disabled={isLoading}
                    >
                        {
                            isLoading
                                ? <ActivityIndicator size={24} color={"#fff"} />
                                : <Text style={styles.buttonText}>Sign up</Text>
                        }
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.linkButton} onPress={() => { router.replace("/(auth)/login") }}>
                        <Text>Already have an account? <Text style={styles.linkButtonTextBold}>sign in</Text></Text>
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
