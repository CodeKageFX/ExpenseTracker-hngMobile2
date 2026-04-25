import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
        screenOptions={{
            headerStyle: { backgroundColor: "#0A0E1A" },
            headerTintColor: "#fff",
            headerTitleStyle: { fontWeight: "bold" },
        }}
    />
  )
}