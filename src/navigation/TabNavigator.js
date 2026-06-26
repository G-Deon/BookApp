import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import { Ionicons } from "@expo/vector-icons";
import { COLORS } from "../constants/theme";
import HomeScreen from "../screens/HomeScreen";
import { AutoresStackNavigator } from "./AutoresStackNavigator";
import { CategoriasStackNavigator } from "./CategoriasStackNavigator";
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
      <Tab.Screen
        name="Início"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="LivrosTab"
        component={LivrosStackNavigator}
        options={{
          title: "Livros",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="book" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="AutoresTab"
        component={AutoresStackNavigator}
        options={{
          title: "Autores",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="people" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="CategoriasTab"
        component={CategoriasStackNavigator}
        options={{
          title: "Categorias",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="grid" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
