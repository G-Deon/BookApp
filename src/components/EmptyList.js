import { StyleSheet, Text, View } from "react-native";
import { COLORS } from "../constants/theme";

export function EmptyList({
  title = "Nenhum item encontrado",
  subtitle = "Use o botão de adicionar para criar o primeiro registro.",
}) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 40,
    paddingHorizontal: 24,
  },
  title: {
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.text,
    textAlign: "center",
  },
  subtitle: {
    marginTop: 8,
    fontSize: 14,
    color: COLORS.muted,
    textAlign: "center",
    lineHeight: 21,
  },
});
