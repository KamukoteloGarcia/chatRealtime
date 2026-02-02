import { Stack } from "expo-router";

export default function AppRoutes() {
  return (
    <Stack>
      <Stack.Screen
        name="index"
        options={{
          headerShown: false,
        }}
      />
      <Stack.Screen
        name="components/(auth)/cadastro/cadastrar"
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="components/(painel)/screens/Home/Home"
        options={{
          headerShown: false,
          title: "Conversas",
        }}
      />
      <Stack.Screen
        name="components/(painel)/screens/Chat/[receiverId]"
        options={{
          headerShown: false,
        }}
      />
    </Stack>
  );
}
