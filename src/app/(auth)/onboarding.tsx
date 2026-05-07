import { useAuth } from "@/context/AuthContext";
import { supabase } from "@/lib/supabase/client";
import { uploadProfileImage } from "@/lib/supabase/storage";
import { Image } from "expo-image";
import * as ImagePicker from "expo-image-picker";
import { useRouter } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Alert, StyleSheet, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OnboardingScreen() {
    const [name, setName] = useState("")
    const [username, setUsername] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [profileImage, setProfileImage] = useState<string | null>(null)

    const router = useRouter()

    const { user, updateUser } = useAuth()

    const showImagePicker = () => {
        Alert.alert(
            "Select profile image",
            "Chooose an option",
            [
                { text: "Camera", onPress: takePhoto },
                { text: "Photo library", onPress: pickImage },
                { text: "Cancel", style: "cancel" }
            ]
        )
    }

    const takePhoto = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()
        if (status != "granted") {
            Alert.alert("Permission required", "Allow permission to use camera")
            return;
        }
        const result = await ImagePicker.launchCameraAsync({
            mediaTypes: ["images"],
            quality: 0.8,
            allowsEditing: true,
            aspect: [1, 1]
        })
        if (!result.canceled && result.assets[0]) {
            setProfileImage(result.assets[0].uri)
        }
    }

    const pickImage = async () => {
        const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync()
        if (status != "granted") {
            Alert.alert("Permission required", "Allow permission to select image from device")
            return;
        }
        const result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ["images"],
            allowsEditing: true,
            aspect: [1, 1],
            quality: 0.8,
        })

        if (!result.canceled && result.assets[0]) {
            setProfileImage(result.assets[0].uri)
        }

    }


    const handleComplete = async () => {

        if (!user) {
            Alert.alert("Not authenticated")
            return
        }

        const trimmedName = name.trimStart()
        const trimmedUsername = username.trim()
        if (!trimmedName || !trimmedUsername) {
            Alert.alert("Input username and name")
            return;
        }
        if (trimmedName.length < 3) {
            Alert.alert("Name must must more than 2 characters")
            return;
        }
        setIsLoading(true)


        try {
            const { data: existUser } = await supabase
                .from("profile")
                .select("id")
                .eq("username", username)
                .neq("id", user?.id)
                .single()

            if (existUser) {
                Alert.alert(`User with username ${username} already exist`)
                setIsLoading(false)
                return;
            }

            let profileImageUrl: string | undefined

            if (profileImage) {
                try {
                    profileImageUrl = await uploadProfileImage(user.id, profileImage)
                } catch (error) {
                    console.error("Image upload failed", error)
                    Alert.alert("Error", "Failed to upload profile image");
                }
            }

            await updateUser({
                name: name,
                username: username,
                profileImage: profileImageUrl,
                isOnboardingCompleted: true
            })

            router.replace("/(tabs)")


        } catch (error: any) {
            const message = error?.message || "Sign up failed, please try again";
            Alert.alert("Error", message);
        }
        finally {
            setIsLoading(false)
        }
    }

    return (
        < SafeAreaView edges={["top", "bottom"]} style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <Text style={styles.title}>Complete your profile</Text>
                    <Text style={styles.subTitle}>Add your information to get started</Text>
                </View>
                <View style={styles.form}>
                    <TouchableOpacity style={styles.imageConntainer} onPress={showImagePicker}>
                        {
                            profileImage ? (
                                <Image source={{ uri: profileImage }} style={styles.profileImage} cachePolicy={"none"} />
                            ) :
                                (
                                    <View style={styles.placeholderImage}>
                                        < Text style={styles.placeholderText}>+</Text>
                                    </View>
                                )
                        }

                        <View style={styles.editBadge}>
                            < Text style={styles.editText}>Edit</Text>
                        </View>
                    </TouchableOpacity>
                    <TextInput
                        placeholder="Full name"
                        placeholderTextColor={"#999"}
                        value={name}
                        style={styles.input}
                        onChangeText={setName}
                        autoCapitalize="words"
                    />
                    <TextInput
                        placeholder="username"
                        placeholderTextColor={"#999"}
                        value={username}
                        style={styles.input}
                        onChangeText={setUsername}
                        autoCapitalize="none"
                        autoComplete="username"
                    />
                    <TouchableOpacity
                        style={[
                            styles.button,
                            isLoading && { opacity: 0.6 }
                        ]}
                        onPress={handleComplete}
                        disabled={isLoading}
                    >
                        {
                            isLoading
                                ? <ActivityIndicator size={24} color={"#fff"} />
                                : <Text style={styles.buttonText}>Complee sign up</Text>
                        }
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
    header: {
        marginBottom: 32
    },
    imageConntainer: {
        position: "relative",
        marginBottom: 32,
    },
    profileImage: {
        width: 120,
        height: 120,
        borderRadius: 60,
        backgroundColor: "#f5f5f5",
    },
    placeholderImage: {
        width: 120,
        height: 120,
        borderStyle: "dashed",
        borderWidth: 2,
        borderRadius: 60,
        borderColor: "#e0e0e0",
        backgroundColor: "#f5f5f5",
        alignItems: "center",
        justifyContent: "center",
        position: "relative"

    },
    placeholderText: {
        fontSize: 48,
        color: "#999",
    },
    editBadge: {
        position: "absolute",
        bottom: 0,
        right: 0,
        backgroundColor: "#000",
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
    },
    editText: {
        color: "#fff",
        fontSize: 12,
        fontWeight: "600"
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
        width: "100%",
        alignItems: "center"
    },
    input: {
        width: "100%",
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
        width: "100%",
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
