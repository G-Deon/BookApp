import { useNavigation, useRoute } from "@react-navigation/native";
import { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from "react-native";

import { EmptyList } from "../../components/EmptyList";
import { COLORS, SHADOW } from "../../constants/theme";
import { useLivroViewModel } from "../../viewmodels/LivroViewModel";

function RadioGroup({ label, options, value, onChange }) {
  return (
    <View style={styles.group}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.radioList}>
        {options.map((option) => {
          const active = value === option.value;
          return (
            <Pressable
              key={String(option.value)}
              onPress={() => onChange(option.value)}
              style={[styles.radioItem, active && styles.radioItemActive]}
            >
              <View
                style={[styles.radioDot, active && styles.radioDotActive]}
              />
              <Text
                style={[styles.radioText, active && styles.radioTextActive]}
              >
                {option.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export default function LivroEditScreen() {
  const navigation = useNavigation();
  const route = useRoute();
  const { getLivroById, autores, categorias, updateLivro } =
    useLivroViewModel();
  const [loadingLivro, setLoadingLivro] = useState(true);
  const [titulo, setTitulo] = useState("");
  const [ano, setAno] = useState("");
  const [idAutor, setIdAutor] = useState(null);
  const [idCategoria, setIdCategoria] = useState(null);
  const [lido, setLido] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const livroId = route.params?.livroId;
  const autorOptions = useMemo(
    () => autores.map((autor) => ({ value: autor.id, label: autor.nome })),
    [autores],
  );
  const categoriaOptions = useMemo(
    () =>
      categorias.map((categoria) => ({
        value: categoria.id,
        label: categoria.nome,
      })),
    [categorias],
  );

  useEffect(() => {
    let active = true;

    async function loadLivro() {
      try {
        const livro = await getLivroById(livroId);
        if (!active) return;

        if (!livro) {
          setErrorMessage("Livro não encontrado.");
          return;
        }

        setTitulo(livro.titulo);
        setAno(livro.ano ? String(livro.ano) : "");
        setIdAutor(livro.idAutor);
        setIdCategoria(livro.idCategoria);
        setLido(livro.lido);
      } catch (error) {
        if (active)
          setErrorMessage(error?.message ?? "Erro ao carregar livro.");
      } finally {
        if (active) setLoadingLivro(false);
      }
    }

    loadLivro();

    return () => {
      active = false;
    };
  }, [getLivroById, livroId]);

  const validate = () => {
    if (!titulo.trim()) return "O título é obrigatório.";
    if (ano.trim() && !/^\d+$/.test(ano.trim()))
      return "O ano deve ser numérico.";
    if (autores.length > 0 && !idAutor) return "Selecione um autor.";
    if (categorias.length > 0 && !idCategoria)
      return "Selecione uma categoria.";
    return "";
  };

  const handleSubmit = async () => {
    const validationError = validate();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setSaving(true);
    setErrorMessage("");
    try {
      await updateLivro({
        id: livroId,
        titulo: titulo.trim(),
        ano: ano.trim() === "" ? null : Number(ano.trim()),
        idAutor,
        idCategoria,
        lido,
      });
      navigation.goBack();
    } catch {
      // Tratado no contexto.
    } finally {
      setSaving(false);
    }
  };

  if (loadingLivro) {
    return (
      <View style={styles.loadingBox}>
        <ActivityIndicator size="large" color={COLORS.primary} />
      </View>
    );
  }

  if (errorMessage && !titulo) {
    return (
      <View style={styles.loadingBox}>
        <EmptyList
          title={errorMessage}
          subtitle="Volte para a lista e tente novamente."
        />
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.formCard}>
        <Text style={styles.heading}>Editar Livro</Text>

        <Text style={styles.label}>Título *</Text>
        <TextInput
          style={styles.input}
          value={titulo}
          onChangeText={setTitulo}
          placeholder="Digite o título"
          placeholderTextColor={COLORS.muted}
        />

        <Text style={styles.label}>Ano</Text>
        <TextInput
          style={styles.input}
          value={ano}
          onChangeText={setAno}
          placeholder="Ex.: 2024"
          placeholderTextColor={COLORS.muted}
          keyboardType="numeric"
        />

        <RadioGroup
          label="Autor"
          options={autorOptions}
          value={idAutor}
          onChange={setIdAutor}
        />
        <RadioGroup
          label="Categoria"
          options={categoriaOptions}
          value={idCategoria}
          onChange={setIdCategoria}
        />

        <View style={styles.switchRow}>
          <View>
            <Text style={styles.label}>Já li este livro?</Text>
            <Text style={styles.helperText}>
              Marque se o livro já foi lido.
            </Text>
          </View>
          <Switch
            value={lido}
            onValueChange={setLido}
            trackColor={{ false: "#CBD5E1", true: "#93C5FD" }}
            thumbColor={lido ? COLORS.primary : "#F8FAFC"}
          />
        </View>

        {errorMessage ? (
          <Text style={styles.errorText}>{errorMessage}</Text>
        ) : null}

        <Pressable
          onPress={handleSubmit}
          style={({ pressed }) => [
            styles.saveButton,
            pressed && styles.pressed,
          ]}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.saveText}>Salvar alterações</Text>
          )}
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  loadingBox: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: COLORS.background,
  },
  container: { padding: 16, backgroundColor: COLORS.background },
  formCard: {
    backgroundColor: COLORS.card,
    borderRadius: 20,
    padding: 18,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  heading: {
    fontSize: 22,
    fontWeight: "900",
    color: COLORS.text,
    marginBottom: 18,
  },
  label: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.text,
    marginBottom: 8,
  },
  helperText: { marginTop: 4, fontSize: 12, color: COLORS.muted },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    marginBottom: 14,
    backgroundColor: COLORS.surface,
    color: COLORS.text,
  },
  group: { marginBottom: 14 },
  radioList: { gap: 10 },
  radioItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: COLORS.surface,
  },
  radioItemActive: { borderColor: COLORS.primary, backgroundColor: "#DBEAFE" },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: COLORS.muted,
  },
  radioDotActive: {
    borderColor: COLORS.primary,
    backgroundColor: COLORS.primary,
  },
  radioText: { fontSize: 14, color: COLORS.text, fontWeight: "600" },
  radioTextActive: { color: COLORS.primary },
  switchRow: {
    marginTop: 6,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
    marginBottom: 14,
  },
  errorText: { color: COLORS.danger, fontWeight: "700", marginBottom: 14 },
  saveButton: {
    borderRadius: 14,
    backgroundColor: COLORS.primary,
    paddingVertical: 14,
    alignItems: "center",
  },
  saveText: { color: "#FFFFFF", fontWeight: "800", fontSize: 16 },
  pressed: { opacity: 0.88 },
});
