import { useNavigation, useRoute } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Switch, Text, TextInput, View } from 'react-native';

import { EmptyList } from '../../components/EmptyList';
import { COLORS, SHADOW } from '../../constants/theme';
import { useAutorViewModel } from '../../viewmodels/AutorViewModel';

export default function AutorEditScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { getAutorById, updateAutor } = useAutorViewModel();
  const [loading, setLoading] = useState(true);
  const [nome, setNome] = useState('');
  const [nacionalidade, setNacionalidade] = useState('');
  const [ativo, setAtivo] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    let mounted = true;
    async function loadAutor() {
      try {
        const autor = await getAutorById(route.params?.autorId);
        if (!mounted) return;
        if (!autor) {
          setErrorMessage('Autor não encontrado.');
          return;
        }
        setNome(autor.nome);
        setNacionalidade(autor.nacionalidade ?? '');
        setAtivo(Boolean(autor.ativo));
      } catch (error) {
        if (mounted) setErrorMessage(error?.message ?? 'Erro ao carregar autor.');
      } finally {
        if (mounted) setLoading(false);
      }
    }
    loadAutor();
    return () => {
      mounted = false;
    };
  }, [getAutorById, route.params?.autorId]);

  const handleSubmit = async () => {
    if (!nome.trim()) {
      setErrorMessage('O nome é obrigatório.');
      return;
    }
    setSaving(true);
    setErrorMessage('');
    try {
      await updateAutor({ id: route.params?.autorId, nome: nome.trim(), nacionalidade: nacionalidade.trim(), ativo });
      navigation.goBack();
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingBox}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (errorMessage && !nome) {
    return (
      <View style={styles.loadingBox}>
        <EmptyList title={errorMessage} subtitle="Volte para a lista e tente novamente." />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>Editar Autor</Text>
        <Text style={styles.label}>Nome *</Text>
        <TextInput style={styles.input} value={nome} onChangeText={setNome} placeholder="Nome do autor" placeholderTextColor={COLORS.muted} />
        <Text style={styles.label}>Nacionalidade</Text>
        <TextInput style={styles.input} value={nacionalidade} onChangeText={setNacionalidade} placeholder="Nacionalidade" placeholderTextColor={COLORS.muted} />

        <View style={styles.switchRow}>
          <View>
            <Text style={styles.label}>Ativo</Text>
            <Text style={styles.helperText}>Marque se o autor está ativo na biblioteca.</Text>
          </View>
          <Switch value={ativo} onValueChange={setAtivo} trackColor={{ false: '#CBD5E1', true: '#93C5FD' }} thumbColor={ativo ? COLORS.primary : '#F8FAFC'} />
        </View>

        {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}

        <Pressable onPress={handleSubmit} style={({ pressed }) => [styles.saveButton, pressed && styles.pressed]}>
          {saving ? <ActivityIndicator color="#FFFFFF" /> : <Text style={styles.saveText}>Salvar alterações</Text>}
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loadingBox: { flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: COLORS.background },
  container: { padding: 16, backgroundColor: COLORS.background },
  card: { backgroundColor: COLORS.card, borderRadius: 20, padding: 18, borderWidth: 1, borderColor: COLORS.border, ...SHADOW },
  heading: { fontSize: 22, fontWeight: '900', color: COLORS.text, marginBottom: 18 },
  label: { fontSize: 14, fontWeight: '800', color: COLORS.text, marginBottom: 8 },
  helperText: { marginTop: 4, fontSize: 12, color: COLORS.muted },
  input: { borderWidth: 1, borderColor: COLORS.border, borderRadius: 14, paddingHorizontal: 14, paddingVertical: 12, marginBottom: 14, backgroundColor: COLORS.surface, color: COLORS.text },
  switchRow: { marginTop: 6, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 16, marginBottom: 14 },
  errorText: { color: COLORS.danger, fontWeight: '700', marginBottom: 14 },
  saveButton: { borderRadius: 14, backgroundColor: COLORS.primary, paddingVertical: 14, alignItems: 'center' },
  saveText: { color: '#FFFFFF', fontWeight: '800', fontSize: 16 },
  pressed: { opacity: 0.88 },
});