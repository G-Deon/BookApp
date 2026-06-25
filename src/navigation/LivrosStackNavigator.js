import { createStackNavigator } from "@react-navigation/stack";

import LivroEditScreen from "../screens/livros/LivroEditScreen";
import LivroFormScreen from "../screens/livros/LivroFormScreen";
import LivrosListScreen from "../screens/livros/LivrosListScreen";

const Stack = createStackNavigator();

export function LivrosStackNavigator() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="LivrosList"
        component={LivrosListScreen}
        options={{ title: "Livros" }}
      />
      <Stack.Screen
        name="LivroForm"
        component={LivroFormScreen}
        options={{ title: "Novo Livro" }}
      />
      <Stack.Screen
        name="LivroEdit"
        component={LivroEditScreen}
        options={{ title: "Editar Livro" }}
      />
    </Stack.Navigator>
  );
}
