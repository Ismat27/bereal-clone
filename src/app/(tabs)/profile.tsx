import { BottomSheet, Button, Host } from "@expo/ui/swift-ui";
import { useState } from "react";
import { StyleSheet, Text, View } from "react-native";

export default function Profile() {
    const [isOpened, setIsOpened] = useState(false)
    return (
        <View style={styles.container}>
            <Text style={styles.helloWorldText}>Profile</Text>
            <Host>
                <Button onPress={() => { setIsOpened(true) }}>
                    <Text>Open bottom sheet</Text>
                </Button>
                <BottomSheet isPresented={isOpened} onIsPresentedChange={setIsOpened}>
                    <View style={{ height: 500 }}>
                        <Text>This is bottom sheet</Text>
                    </View>
                </BottomSheet>
            </Host>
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
