import { Image, StyleSheet, Text, View } from "react-native";

import { AVATAR_ICON } from "../constants/assets";
import { COLORS, SHADOW } from "../constants/theme";

export default function SobreScreen() {
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image source={AVATAR_ICON} style={styles.image} />
        <Text style={styles.title}>Sobre o BiblioApp</Text>
        <Text style={styles.text}>
          Aplicativo móvel para gerenciamento pessoal de biblioteca, com SQLite
          local, navegação em Drawer/Tabs/Stack e padrão MVVM.
        </Text>
        <Text style={styles.text}>
          Feito para registrar livros, autores e categorias com foco em
          simplicidade, desempenho e funcionamento offline.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: COLORS.background },
  card: {
    alignItems: "center",
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    padding: 24,
    ...SHADOW,
  },
  image: { width: 86, height: 86, borderRadius: 24, marginBottom: 16 },
  title: {
    fontSize: 22,
    fontWeight: "900",
    color: COLORS.text,
    textAlign: "center",
  },
  text: {
    marginTop: 12,
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.muted,
    textAlign: "center",
  },
});
