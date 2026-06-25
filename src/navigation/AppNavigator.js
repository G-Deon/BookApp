import { createDrawerNavigator } from "@react-navigation/drawer";

import { COLORS } from "../constants/theme";
import SobreScreen from "../screens/SobreScreen";
import { CategoriasStackNavigator } from "./CategoriasStackNavigator";
import { TabNavigator } from "./TabNavigator";

const Drawer = createDrawerNavigator();

export function AppNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: COLORS.background },
        headerTitleStyle: { color: COLORS.text, fontWeight: "800" },
        drawerActiveTintColor: COLORS.primary,
      }}
    >
      <Drawer.Screen
        name="Principal"
        component={TabNavigator}
        options={{ title: "BiblioApp" }}
      />
      <Drawer.Screen
        name="Categorias"
        component={CategoriasStackNavigator}
        options={{ title: "Categorias" }}
      />
      <Drawer.Screen name="Sobre" component={SobreScreen} />
    </Drawer.Navigator>
  );
}
