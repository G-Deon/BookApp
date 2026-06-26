/* eslint-disable react/no-unescaped-entities */
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";

import { Ionicons } from "@expo/vector-icons";
import { LOGO } from "../constants/assets";
import { COLORS, SHADOW } from "../constants/theme";
const FEATURES = [
  {
    icon: "server-outline",
    title: "Dados locais",
    description:
      "Seus dados ficam só no seu dispositivo, sem depender de internet.",
  },
  {
    icon: "search-outline",
    title: "Busca rápida",
    description: "Pesquise por título, autor ou categoria na hora.",
  },
  {
    icon: "pricetags-outline",
    title: "Categorias livres",
    description:
      "Monte sua própria organização, do jeito que faz sentido pra você.",
  },
];

const INFO = [
  { label: "Versão", value: "1.0.0", badge: "estável" },
  { label: "Banco de dados", value: "SQLite" },
  { label: "Plataforma", value: "React Native" },
];

export default function SobreScreen() {
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Card principal */}
      <View style={styles.card}>
        <Image source={LOGO} style={styles.image} />
        <Text style={styles.text}>
          Diz a lenda que, um dia, uma pilha de livros quase "perdeu" seus
          próprios autores. Como lembrar quem escreveu cada história, quais
          categorias combinavam com cada humor e em qual volume ficou anotado o
          que você já leu?
        </Text>

        <Text style={styles.text}>
          Foi aí que nasceu o {<Text style={styles.textBold}>BookApp</Text>}, um
          pequeno arquivo de pergaminho digital, criado para organizar sua
          biblioteca do jeito mais simples possível.
        </Text>

        <Text style={styles.text}>
          Registre livros, autores e categorias, tudo salvo no SQLite local
          para funcionar offline, com busca rápida e gravação estável sempre à
          mão.
        </Text>
      </View>

      {/* Card de funcionalidades */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Funcionalidades</Text>
        {FEATURES.map((feat, index) => (
          <View
            key={feat.title}
            style={[
              styles.featureRow,
              index === FEATURES.length - 1 && styles.featureRowLast,
            ]}
          >
            <View style={styles.featIcon}>
              <Ionicons name={feat.icon} size={18} color={COLORS.primary} />
            </View>
            <View style={styles.featText}>
              <Text style={styles.featTitle}>{feat.title}</Text>
              <Text style={styles.featDesc}>{feat.description}</Text>
            </View>
          </View>
        ))}
      </View>

      {/* Card de informações */}
      <View style={styles.card}>
        <Text style={styles.sectionTitle}>Informações do App</Text>
        {INFO.map((item, index) => (
          <View
            key={item.label}
            style={[
              styles.infoRow,
              index === INFO.length - 1 && styles.infoRowLast,
            ]}
          >
            <Text style={styles.infoLabel}>{item.label}</Text>
            <View style={styles.infoRight}>
              <Text style={styles.infoValue}>{item.value}</Text>
              {item.badge && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.badge}</Text>
                </View>
              )}
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  content: {
    padding: 16,
    gap: 12,
    paddingBottom: 32,
  },

  // Card base
  card: {
    borderRadius: 16,
    backgroundColor: COLORS.surface,
    padding: 20,
    ...SHADOW,
  },

  // Card principal
  image: {
    width: 86,
    height: 86,
    borderRadius: 24,
    marginBottom: 12,
    alignSelf: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: COLORS.text,
    textAlign: "center",
    marginBottom: 4,
  },
  text: {
    marginTop: 10,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.muted,
    textAlign: "center",
  },
  textBold: {
    fontWeight: "700",
    marginTop: 10,
    fontSize: 14,
    lineHeight: 21,
    color: COLORS.muted,
    textAlign: "center",
  },

  // Section title
  sectionTitle: {
    fontSize: 11,
    fontWeight: "600",
    color: COLORS.muted,
    letterSpacing: 0.6,
    marginBottom: 12,
  },

  // Features
  featureRow: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 10,
    paddingVertical: 9,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.background,
  },
  featureRowLast: {
    borderBottomWidth: 0,
    paddingBottom: 0,
  },
  featIcon: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: COLORS.background,
    alignItems: "center",
    justifyContent: "center",
  },
  featEmoji: {
    fontSize: 16,
  },
  featText: {
    flex: 1,
  },
  featTitle: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.text,
    marginBottom: 2,
  },
  featDesc: {
    fontSize: 12,
    color: COLORS.muted,
    lineHeight: 17,
  },

  // Info
  infoRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 7,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.background,
  },
  infoRowLast: {
    borderBottomWidth: 0,
  },
  infoLabel: {
    fontSize: 13,
    color: COLORS.muted,
  },
  infoRight: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  infoValue: {
    fontSize: 13,
    fontWeight: "500",
    color: COLORS.text,
  },
  badge: {
    backgroundColor: COLORS.background,
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 2,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: "500",
    color: COLORS.primary, // azul ciano do seu tema
  },
});
