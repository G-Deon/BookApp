import { useNavigation } from "@react-navigation/native";
import { useState } from "react";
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

import { COLORS, SHADOW } from "../../constants/theme";
import { useCategoriaViewModel } from "../../viewmodels/CategoriaViewModel";

export default function CategoriaFormScreen() {
  const navigation = useNavigation();
  const { addCategoria } = useCategoriaViewModel();
  const [nome, setNome] = useState("");
  const [descricao, setDescricao] = useState("");
  const [favorita, setFavorita] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    if (!nome.trim()) {
      setErrorMessage("O nome é obrigatório.");
      return;
    }
    setSaving(true);
    setErrorMessage("");
    try {
      await addCategoria({
        nome: nome.trim(),
        descricao: descricao.trim(),
        favorita,
      });
      navigation.goBack();
    } catch {
      // Tratado no contexto.
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>Nova Categoria</Text>
        <Text style={styles.label}>Nome *</Text>
        <TextInput
          style={styles.input}
          value={nome}
          onChangeText={setNome}
          placeholder="Nome da categoria"
          placeholderTextColor={COLORS.muted}
        />
        <Text style={styles.label}>Descrição</Text>
        <TextInput
          style={styles.input}
          value={descricao}
          onChangeText={setDescricao}
          placeholder="Descrição"
          placeholderTextColor={COLORS.muted}
          multiline
        />

        <View style={styles.switchRow}>
          <View>
            <Text style={styles.label}>Favorita</Text>
            <Text style={styles.helperText}>
              Marque se esta for uma categoria favorita.
            </Text>
          </View>
          <Switch
            value={favorita}
            onValueChange={setFavorita}
            trackColor={{ false: "#CBD5E1", true: "#93C5FD" }}
            thumbColor={favorita ? COLORS.primary : "#F8FAFC"}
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
            <Text style={styles.saveText}>Salvar</Text>
          )}
        </Pressable>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, backgroundColor: COLORS.background },
  card: {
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
    minHeight: 48,
  },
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
