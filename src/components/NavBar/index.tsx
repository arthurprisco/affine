import { View, Text, Image, TouchableOpacity } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "../../shared/colors";

export function NavBar({ navigation, back }: any) {
  const insets = useSafeAreaInsets();

  function openDrawer() {
    navigation.getParent()?.openDrawer();
  }

  // A ação sobe do navegador de tabs até o stack, que tem a rota `AppTabs`.
  function goHome() {
    navigation.navigate("AppTabs", { screen: "Home" });
  }

  return (
    <View
      className="flex-row items-center justify-between bg-primary px-5 pb-4 shadow-md shadow-black/20"
      style={{ paddingTop: insets.top + 10 }}
    >
      {back ? (
        // Área de clique maior; margem negativa compensa o padding
        <TouchableOpacity
          className="-ml-2 flex-row items-center p-2"
          onPress={navigation.goBack}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
        >
          <Feather
            name="chevron-left"
            size={28}
            color={colors.on.primary.strong}
          />
          <Text className="font-body text-base text-on-primary-strong">
            Voltar
          </Text>
        </TouchableOpacity>
      ) : (
        <TouchableOpacity
          className="-ml-1 p-1"
          onPress={goHome}
          accessibilityRole="button"
          accessibilityLabel="Ir para o início"
        >
          <Image
            source={require("../../assets/Logo.png")}
            className="h-10 w-6"
            resizeMode="contain"
          />
        </TouchableOpacity>
      )}

      <TouchableOpacity className="-ml-2 p-2" onPress={openDrawer}>
        <Feather name="menu" size={24} color={colors.on.primary.strong} />
      </TouchableOpacity>
    </View>
  );
}
