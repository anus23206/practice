import TabIcon from "@/components/tabIcon";
import { Tabs } from "expo-router";


export default function RootLayout() {
  return <Tabs screenOptions={{
    headerShown: false,
    tabBarStyle: {
      position: 'absolute',
      bottom: 55,
      backgroundColor: "#e9e3e3ff", // background color
      height: 70,                 // tab bar height
      paddingBottom: 10,          // bottom padding
      paddingTop: 10,             // top padding
      borderTopWidth: 0,          // remove top border
      shadowColor: "#000",        // shadow
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 5,
      borderRadius: 30
    },
    tabBarActiveTintColor:'#000'
  }}>
    <Tabs.Screen name="index"
      options={{
        title: "Home",
        tabBarIcon: ({ focused }) => (<TabIcon focused={focused} uri={require("../../assets/images/house.png")} />),
      }} />

    <Tabs.Screen name="profile"
      options={{
        title: "Profile",
        tabBarIcon: ({ focused }) => (<TabIcon focused={focused} uri={require("../../assets/images/user.png")} />),
      }} />

    <Tabs.Screen name="contact"
      options={{
        title: "Contact",
        tabBarIcon: ({ focused }) => (<TabIcon focused={focused} uri={require("../../assets/images/telephone.png")} />),
      }} />
  </Tabs>
}
