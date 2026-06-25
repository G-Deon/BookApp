import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { ConfirmModal } from '../../components/ConfirmModal';
import { EmptyList } from '../../components/EmptyList';
import { SearchBar } from '../../components/SearchBar';
import { COLORS, SHADOW } from '../../constants/theme';
import { useCategoriaViewModel } from '../../viewmodels/CategoriaViewModel';

export default function CategoriasListScreen() {
  const navigation = useNavigation();
  const { categorias, loading, deleteCategoria, refreshCategorias } = useCategoriaViewModel();
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  useFocusEffect(
    useCallback(() => {
      refreshCategorias();
    }, [refreshCategorias]),
  );

  const filteredCategorias = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return categorias.filter((categoria) => categoria.nome.toLowerCase().includes(normalized));
  }, [categorias, query]);

  const handleDelete = async () => {
    if (!selected) return;
    await deleteCategoria(selected.id);
    setSelected(null);
  };

  return (
    <View style={styles.container}>
      <SearchBar value={query} onChangeText={setQuery} placeholder="Buscar categoria por nome" />

      {loading ? (
        <View style={styles.loadingBox}>
          <ActivityIndicator size="large" color={COLORS.primary} />
        </View>
      ) : (
        <FlatList
          data={filteredCategorias}
          keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <View style={styles.info}>
                <Text style={styles.title}>{item.nome}</Text>
                <Text style={styles.subtitle}>{item.descricao || 'Sem descrição'}</Text>
                <Text style={[styles.status, item.favorita ? styles.favorite : styles.common]}>{item.favorita ? 'Favorita' : 'Normal'}</Text>
              </View>
              <View style={styles.actions}>
                <Pressable onPress={() => navigation.navigate('CategoriaEdit', { categoriaId: item.id })} style={({ pressed }) => [styles.button, styles.editButton, pressed && styles.pressed]}>
                  <Text style={styles.editText}>Editar</Text>
                </Pressable>
                <Pressable onPress={() => setSelected(item)} style={({ pressed }) => [styles.button, styles.deleteButton, pressed && styles.pressed]}>
                  <Text style={styles.deleteText}>Excluir</Text>
                </Pressable>
              </View>
            </View>
          )}
          contentContainerStyle={filteredCategorias.length === 0 ? styles.emptyContent : styles.listContent}
          ListEmptyComponent={<EmptyList title="Nenhuma categoria encontrada" subtitle="Crie uma nova categoria para começar." />}
        />
      )}

      <Pressable style={styles.fab} onPress={() => navigation.navigate('CategoriaForm')}>
        <Text style={styles.fabText}>+</Text>
      </Pressable>

      <ConfirmModal visible={Boolean(selected)} itemName={selected?.nome ?? ''} onCancel={() => setSelected(null)} onConfirm={handleDelete} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: COLORS.background },
  card: { backgroundColor: COLORS.card, borderWidth: 1, borderColor: COLORS.border, borderRadius: 18, padding: 16, marginBottom: 14, ...SHADOW },
  info: { gap: 6 },
  title: { fontSize: 16, fontWeight: '800', color: COLORS.text },
  subtitle: { color: COLORS.muted, fontSize: 14 },
  status: { fontSize: 13, fontWeight: '700' },
  favorite: { color: COLORS.primary },
  common: { color: COLORS.muted },
  actions: { flexDirection: 'row', gap: 10, marginTop: 14 },
  button: { flex: 1, borderRadius: 12, paddingVertical: 10, alignItems: 'center' },
  editButton: { backgroundColor: '#DBEAFE' },
  deleteButton: { backgroundColor: '#FEE2E2' },
  editText: { color: COLORS.primary, fontWeight: '800' },
  deleteText: { color: COLORS.danger, fontWeight: '800' },
  listContent: { paddingBottom: 90 },
  emptyContent: { flexGrow: 1, paddingBottom: 90 },
  loadingBox: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  fab: { position: 'absolute', right: 20, bottom: 24, width: 58, height: 58, borderRadius: 29, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.primary, ...SHADOW },
  fabText: { fontSize: 30, lineHeight: 32, color: '#FFFFFF', fontWeight: '700' },
  pressed: { opacity: 0.88 },
});