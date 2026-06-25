import { createStackNavigator } from "@react-navigation/stack";

import AutorEditScreen from "../screens/autores/AutorEditScreen";
import AutorFormScreen from "../screens/autores/AutorFormScreen";
import AutoresListScreen from "../screens/autores/AutoresListScreen";

const Stack = createStackNavigator();

export function AutoresStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="AutoresList"
        component={AutoresListScreen}
        options={{ title: "Autores" }}
      />
      <Stack.Screen
        name="AutorForm"
        component={AutorFormScreen}
        options={{ title: "Novo Autor" }}
      />
      <Stack.Screen
        name="AutorEdit"
        component={AutorEditScreen}
        options={{ title: "Editar Autor" }}
      />
    </Stack.Navigator>
  );
}
