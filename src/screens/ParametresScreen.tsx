import { View, Text, StyleSheet, Switch, TouchableOpacity, Alert } from "react-native";
import { useTheme } from "../context/ThemeContext";
import { clearCaptures } from "../database";


export default function ParametresScreen() {
  const { isDark, toggleTheme } = useTheme();

  const handleReset = () => {
    Alert.alert(
      "Réinitialiser la collection",
      "Toutes tes photos seront supprimées. Es-tu sûr ?",
      [
        { text: "Annuler", style: "cancel" },
        { text: "Supprimer", style: "destructive", onPress: () => clearCaptures() },
      ]
    );
  };
 return (
    <View style={[styles.container, { backgroundColor: isDark ? "#2c2c2e" : "#f2f2f7" }]}>
      <View style={[styles.row, { borderBottomColor: isDark ? "#48484a" : "#eee" }]}>
        <Text style={[styles.label, { color: isDark ? "#fff" : "#000" }]}>Mode sombre</Text>
        <Switch value={isDark} onValueChange={toggleTheme} />
      </View>
      <TouchableOpacity style={styles.boutonReset} onPress={handleReset}>
        <Text style={styles.boutonTexte}>Réinitialiser la collection</Text>
      </TouchableOpacity>
    </View>
  );
}
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  label: { fontSize: 16 },
  boutonReset: {
    marginTop: 32,
    backgroundColor: "#FF3B30",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  boutonTexte: { color: "white", fontWeight: "bold", fontSize: 16 },
});
