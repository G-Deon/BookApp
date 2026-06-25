import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { COLORS } from "../constants/theme";
import HomeScreen from "../screens/HomeScreen";
import { AutoresStackNavigator } from "./AutoresStackNavigator";
import { LivrosStackNavigator } from "./LivrosStackNavigator";

const Tab = createBottomTabNavigator();

export function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: COLORS.primary,
      }}
    >
      <Tab.Screen name="Início" component={HomeScreen} />
      <Tab.Screen
        name="LivrosTab"
        component={LivrosStackNavigator}
        options={{ title: "Livros" }}
      />
      <Tab.Screen
        name="AutoresTab"
        component={AutoresStackNavigator}
        options={{ title: "Autores" }}
      />
    </Tab.Navigator>
  );
}
