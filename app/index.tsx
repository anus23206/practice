import { account } from "@/lib/appwrite";
import { useRouter } from "expo-router";
import { useEffect } from "react";

export default function RootRedirect() {
  const router = useRouter();

  useEffect(() => {
    const checkUser = async () => {
      try {
        await account.get();          // checks if user is logged in
        router.replace("/(tabs)");    // already logged in → go to tabs
      } catch {
        router.replace("/login");     // not logged in → go to login
      }
    };
    checkUser();
  }, []);

  return null;
}
