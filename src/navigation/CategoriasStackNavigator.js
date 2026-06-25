import { createStackNavigator } from "@react-navigation/stack";

import CategoriaEditScreen from "../screens/categorias/CategoriaEditScreen";
import CategoriaFormScreen from "../screens/categorias/CategoriaFormScreen";
import CategoriasListScreen from "../screens/categorias/CategoriasListScreen";

const Stack = createStackNavigator();

export function CategoriasStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="CategoriasList"
        component={CategoriasListScreen}
        options={{ title: "Categorias" }}
      />
      <Stack.Screen
        name="CategoriaForm"
        component={CategoriaFormScreen}
        options={{ title: "Nova Categoria" }}
      />
      <Stack.Screen
        name="CategoriaEdit"
        component={CategoriaEditScreen}
        options={{ title: "Editar Categoria" }}
      />
    </Stack.Navigator>
  );
}
