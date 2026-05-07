import { NativeTabs } from "expo-router/unstable-native-tabs";

export default function TabsLayout() {
    return (
        <NativeTabs>
            <NativeTabs.Trigger name="index">
                <NativeTabs.Trigger.Label>Home</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon sf={"house"} />
            </NativeTabs.Trigger>
             <NativeTabs.Trigger name="profile">
                <NativeTabs.Trigger.Label>Profile</NativeTabs.Trigger.Label>
                <NativeTabs.Trigger.Icon sf={"person"} />
            </NativeTabs.Trigger>
        </NativeTabs>
        // <Tabs
        //     screenOptions={{ tabBarActiveTintColor: "coral" }}>
        //     <Tabs.Screen
        //         name="index"
        //         options={{
        //             title: "Home",
        //             tabBarIcon: ({ focused, color, size }) => (
        //                 <Ionicons color={color} size={size} name={focused ? "home" : "home-outline"} />
        //             )
        //         }} />

        //     <Tabs.Screen name="profile" options={{
        //         title: "Profile", tabBarIcon: ({ focused, color, size }) => (
        //             <Ionicons color={color} size={size} name={focused ? "person" : "person-outline"} />
        //         )
        //     }} />
        // </Tabs>
    );
}
