import { Image, StyleSheet, Text, View } from "react-native";

import { LOGO } from "../constants/assets";
import { COLORS, SHADOW } from "../constants/theme";
import { useAppContext } from "../context/AppContext";

function DashboardCard({ label, value }) {
  return (
    <View style={styles.dashboardCard}>
      <Text style={styles.cardLabel}>{label}</Text>
      <Text style={styles.cardValue}>{value}</Text>
    </View>
  );
}

export default function HomeScreen() {
  const { livros, autores, categorias } = useAppContext();
  const totalLivros = livros.length;
  const livrosLidos = livros.filter((item) => item.lido).length;

  return (
    <View style={styles.container}>
      <View style={styles.hero}>
        <Image source={LOGO} style={styles.heroImage} />
        <View style={styles.heroText}>
          <Text style={styles.title}>BookApp</Text>
          <Text style={styles.subtitle}>
            Seu gerenciador de biblioteca pessoal.
          </Text>
        </View>
      </View>

      <View style={styles.grid}>
        <DashboardCard label="Total de Livros" value={totalLivros} />
        <DashboardCard label="Livros Lidos" value={livrosLidos} />
        <DashboardCard label="Total de Autores" value={autores.length} />
        <DashboardCard label="Total de Categorias" value={categorias.length} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: COLORS.background,
  },
  hero: {
    flexDirection: "row",
    alignItems: "center",
    gap: 16,
    marginBottom: 24,
    padding: 18,
    borderRadius: 20,
    backgroundColor: COLORS.surface,
    ...SHADOW,
  },
  heroImage: {
    width: 68,
    height: 68,
    borderRadius: 18,
  },
  heroText: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    fontWeight: "900",
    color: COLORS.text,
  },
  subtitle: {
    marginTop: 6,
    fontSize: 15,
    color: COLORS.muted,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
  },
  dashboardCard: {
    width: "47%",
    minHeight: 110,
    justifyContent: "center",
    borderRadius: 18,
    padding: 16,
    backgroundColor: COLORS.card,
    borderWidth: 1,
    borderColor: COLORS.border,
    ...SHADOW,
  },
  cardLabel: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.muted,
  },
  cardValue: {
    marginTop: 12,
    fontSize: 28,
    fontWeight: "900",
    color: COLORS.primary,
  },
});
