// /app/_layout.tsx
import { Slot, Stack } from "expo-router";
import "./global.css";

export default function RootLayout() {
  return <Stack screenOptions={{headerShown:false}}>
     <Slot />  
  </Stack>
   // Provides navigation context
}
