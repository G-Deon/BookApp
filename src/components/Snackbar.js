import { useEffect } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { COLORS, SHADOW } from "../constants/theme";

export function Snackbar({ visible, message, type = "success", onDismiss }) {
  useEffect(() => {
    if (!visible) {
      return undefined;
    }

    const timer = setTimeout(() => onDismiss?.(), 2600);
    return () => clearTimeout(timer);
  }, [visible, onDismiss]);

  if (!visible) {
    return null;
  }

  return (
    <View style={styles.container} pointerEvents="box-none">
      <Pressable
        onPress={onDismiss}
        style={[
          styles.snackbar,
          type === "error" ? styles.error : styles.success,
        ]}
      >
        <Text style={styles.message}>{message}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    left: 16,
    right: 16,
    bottom: 24,
    alignItems: "center",
  },
  snackbar: {
    width: "100%",
    borderRadius: 14,
    paddingHorizontal: 16,
    paddingVertical: 14,
    ...SHADOW,
  },
  success: {
    backgroundColor: COLORS.success,
  },
  error: {
    backgroundColor: COLORS.danger,
  },
  message: {
    color: "#FFFFFF",
    fontWeight: "700",
    textAlign: "center",
  },
});
