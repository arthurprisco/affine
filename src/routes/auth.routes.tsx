import { useEffect } from "react";
import { StatusBar } from "react-native";
import * as SystemUI from "expo-system-ui";
import { colors } from "../shared/colors";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { LoginScreen } from "../screens/auth/Login";
import { RegisterScreen } from "../screens/auth/Register";

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

const Stack = createNativeStackNavigator();

export default function AuthRoutes() {
  // Login/cadastro: fundo raiz da janela (atrás da barra do sistema) igual ao da tela.
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.background);
  }, []);

  return (
    <>
      {/* Telas de login têm fundo claro: ícones escuros na barra do sistema. */}
      <StatusBar barStyle="dark-content" />
      <Stack.Navigator>
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="Register"
          component={RegisterScreen}
          options={{ headerShown: false }}
        />
      </Stack.Navigator>
    </>
  );
}
