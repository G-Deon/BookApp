import { useFocusEffect, useNavigation } from "@react-navigation/native";
import { useCallback, useMemo, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

import { CardLivro } from "../../components/CardLivro";
import { ConfirmModal } from "../../components/ConfirmModal";
import { EmptyList } from "../../components/EmptyList";
import { SearchBar } from "../../components/SearchBar";
import { COLORS, SHADOW } from "../../constants/theme";
import { useLivroViewModel } from "../../viewmodels/LivroViewModel";

const FILTERS = [
  { label: "Todos", value: "todos" },
  { label: "Lidos", value: "lidos" },
  { label: "Não lidos", value: "nao_lidos" },
];

export default function LivrosListScreen() {
  const navigation = useNavigation();
  const { livros, loading, deleteLivro, refreshLivros } = useLivroViewModel();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("todos");
  const [selected, setSelected] = useState(null);

  useFocusEffect(
    useCallback(() => {
      refreshLivros();
    }, [refreshLivros]),
  );

  const filteredLivros = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return livros.filter((livro) => {
      const matchQuery = livro.titulo.toLowerCase().includes(normalizedQuery);
      const matchFilter =
        filter === "todos"
          ? true
          : filter === "lidos"
            ? livro.lido
            : !livro.lido;
      return matchQuery && matchFilter;
    });
  }, [filter, livros, query]);

  const handleDelete = async () => {
    if (!selected) return;
    await deleteLivro(selected.id);
    setSelected(null);
  };

  return (
    <View style={styles.container}>
      <SearchBar
        value={query}
        onChangeText={setQuery}
        placeholder="Buscar livro por título"
      />

      <View style={styles.filterRow}>
        {FILTERS.map((item) => {
          const active = item.value === filter;
          return (
            <Pressable
              key={item.value}
              onPress={() => setFilter(item.value)}
              style={[styles.filterButton, active && styles.filterButtonActive]}
            >
              <View style={[styles.radio, active && styles.radioActive]} />
              <Text
                style={[styles.filterLabel, active && styles.filterLabelActive]}
              >
                {item.label}
              </Text>
            </Pressable>
          );
        })}
      </View>

      {loading ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : (
        <FlatList
          data={filteredLivros}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <CardLivro
              item={item}
              onEdit={() =>
                navigation.navigate("LivroEdit", { livroId: item.id })
              }
              onDelete={() => setSelected(item)}
            />
          )}
          contentContainerStyle={
            filteredLivros.length === 0
              ? styles.emptyContent
              : styles.listContent
          }
          ListEmptyComponent={
            <EmptyList
              title="Nenhum livro encontrado"
              subtitle="Ajuste a busca, o filtro ou cadastre um novo livro."
            />
          }
        />
      )}

      <Pressable
        style={styles.fab}
        onPress={() => navigation.navigate("LivroForm")}
      >
        <Text style={styles.fabText}>+</Text>
      </Pressable>

      <ConfirmModal
        visible={Boolean(selected)}
        itemName={selected?.titulo ?? ""}
        onCancel={() => setSelected(null)}
        onConfirm={handleDelete}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.background, padding: 16 },
  filterRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginBottom: 16,
  },
  filterButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: COLORS.surface,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  filterButtonActive: {
    borderColor: COLORS.primary,
    backgroundColor: "#DBEAFE",
  },
  radio: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.muted,
  },
  radioActive: { borderColor: COLORS.primary, backgroundColor: COLORS.primary },
  filterLabel: { color: COLORS.muted, fontWeight: "700" },
  filterLabelActive: { color: COLORS.primary },
  listContent: { paddingBottom: 90 },
  emptyContent: { flexGrow: 1, paddingBottom: 90 },
  loadingBox: { flex: 1, alignItems: "center", justifyContent: "center" },
  fab: {
    position: "absolute",
    right: 20,
    bottom: 24,
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.primary,
    ...SHADOW,
  },
  fabText: {
    fontSize: 30,
    lineHeight: 32,
    color: "#FFFFFF",
    fontWeight: "700",
  },
});
