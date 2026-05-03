import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{ tabBarActiveTintColor: "coral" }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: "Home",
                    tabBarIcon: ({ focused, color, size }) => (
                        <Ionicons color={color} size={size} name={focused ? "home" : "home-outline"} />
                    )
                }} />
            <Tabs.Screen name="about" options={{
                title: "About", tabBarIcon: ({ focused, color, size }) => (
                    <Ionicons color={color} size={size} name={focused ? "information-circle" : "information-circle-outline"} />
                )
            }} />
            <Tabs.Screen name="profile" options={{
                title: "Profile", tabBarIcon: ({ focused, color, size }) => (
                    <Ionicons color={color} size={size} name={focused ? "person" : "person-outline"} />
                )
            }} />
        </Tabs>
    );
}
