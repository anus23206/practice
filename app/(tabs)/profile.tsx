import { account } from "@/lib/appwrite";
import type { Models } from "appwrite";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { Image, Pressable, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
  const router = useRouter();
  const [user, setUser] = useState<Models.User | null>(null);

  useEffect(() => {
    async function fetchUser() {
      try {
        const currentUser = await account.get();
        setUser(currentUser);
      } catch (err) {
        console.log(err);
      }
    }
    fetchUser();
  }, []);

  const handleLogout = async () => {
    await account.deleteSession("current");
    router.replace("/login");
  };

  if (!user) return null;

  return (
    <SafeAreaView className="flex-1 p-5 bg-white">
      <View className="items-center mt-10">
        <Image
          source={require("../../assets/images/dummy.jpeg")}
          className="h-32 w-32 rounded-full"
        />
        <Text className="text-2xl font-bold mt-4">{user.name}</Text>
        <Text className="text-lg text-gray-500">{user.email}</Text>
      </View>

      <Pressable
  onPress={handleLogout}
  style={{
    backgroundColor: "gray",
    padding: 20,
    borderRadius: 10,
    marginTop: 40,
  }}
>
  <Text style={{ color: "white", fontWeight: "bold", textAlign: "center", fontSize:20 }}>
    Log Out
  </Text>
</Pressable>


    </SafeAreaView>
  );
}
