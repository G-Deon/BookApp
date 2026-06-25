import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import { BOOK_ICON } from "../constants/assets";
import { COLORS, SHADOW } from "../constants/theme";

export function CardLivro({ item, onEdit, onDelete }) {
  return (
    <View style={styles.card}>
      <View style={styles.headerRow}>
        <Image source={BOOK_ICON} style={styles.image} />
        <View style={styles.headerContent}>
          <Text style={styles.title}>{item.titulo}</Text>
          <Text style={styles.subtitle}>
            {item.autorNome || "Autor não informado"}
          </Text>
        </View>
        {item.lido ? (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>Lido</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.details}>
        <Text style={styles.detailText}>Ano: {item.ano || "-"}</Text>
        <Text style={styles.detailText}>
          Categoria: {item.categoriaNome || "-"}
        </Text>
      </View>

      <View style={styles.actions}>
        <Pressable
          onPress={onEdit}
          style={({ pressed }) => [
            styles.actionButton,
            styles.editButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={styles.actionText}>Editar</Text>
        </Pressable>
        <Pressable
          onPress={onDelete}
          style={({ pressed }) => [
            styles.actionButton,
            styles.deleteButton,
            pressed && styles.pressed,
          ]}
        >
          <Text style={[styles.actionText, styles.deleteText]}>Excluir</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 18,
    padding: 16,
    marginBottom: 14,
    ...SHADOW,
  },
  headerRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 12,
  },
  image: {
    width: 52,
    height: 52,
    borderRadius: 14,
    backgroundColor: COLORS.surface,
  },
  headerContent: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "800",
    color: COLORS.text,
  },
  subtitle: {
    marginTop: 4,
    fontSize: 13,
    color: COLORS.muted,
  },
  badge: {
    backgroundColor: "#DCFCE7",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: "800",
    color: COLORS.success,
  },
  details: {
    marginTop: 12,
    gap: 6,
  },
  detailText: {
    fontSize: 14,
    color: COLORS.text,
  },
  actions: {
    flexDirection: "row",
    gap: 10,
    marginTop: 14,
  },
  actionButton: {
    flex: 1,
    borderRadius: 12,
    paddingVertical: 10,
    alignItems: "center",
  },
  editButton: {
    backgroundColor: "#DBEAFE",
  },
  deleteButton: {
    backgroundColor: "#FEE2E2",
  },
  actionText: {
    fontWeight: "800",
    color: COLORS.primary,
  },
  deleteText: {
    color: COLORS.danger,
  },
  pressed: {
    opacity: 0.82,
  },
});
