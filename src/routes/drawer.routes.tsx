import { useEffect } from "react";
import { StatusBar } from "react-native";
import * as SystemUI from "expo-system-ui";
import { colors } from "../shared/colors";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { NavigatorScreenParams } from "@react-navigation/native";
import AppRoutes, { AppStackParamList } from "./app.routes";
import { DrawerContent } from "../components/DrawerContent";

export type DrawerParamList = {
  Tabs: NavigatorScreenParams<AppStackParamList>;
};

const Drawer = createDrawerNavigator<DrawerParamList>();

export default function DrawerRoutes() {
  // A faixa da barra do sistema (horas, bateria) mostra o fundo raiz da janela:
  // pinta de `primary` para emendar com a NavBar.
  useEffect(() => {
    SystemUI.setBackgroundColorAsync(colors.primary);
  }, []);

  return (
    <>
      {/* A NavBar (primary) fica por trás da barra do sistema: ícones claros. */}
      <StatusBar barStyle="light-content" />
      <Drawer.Navigator
        drawerContent={(props) => <DrawerContent {...props} />}
        screenOptions={{
          headerShown: false,
          drawerType: "slide",
          drawerPosition: "right",
          drawerStyle: { width: 280 },
          overlayColor: "rgba(0,0,0,0.5)",
          swipeEdgeWidth: 40,
        }}
      >
        <Drawer.Screen name="Tabs" component={AppRoutes} />
      </Drawer.Navigator>
    </>
  );
}
