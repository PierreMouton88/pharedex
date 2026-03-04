import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from "react-native";
import { RouteProp, useRoute } from "@react-navigation/native";
import { PharesStackParamList } from "../types";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Image } from 'expo-image';

type Route = RouteProp<PharesStackParamList, "PharesDetail">;

export default function PharesDetailScreen() {
  const route = useRoute<Route>();
  const { phare } = route.params;

  type Nav = NativeStackNavigationProp<PharesStackParamList, "PharesDetail">;
  const navigation = useNavigation<Nav>();

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Image source={{ uri: phare.imageUrl }} style={styles.image} />
      <Text style={styles.nom}>{phare.nom}</Text>
      <Text style={styles.commune}>
        {phare.commune}, {phare.departement}
      </Text>
      <View style={styles.stat}>
        <Text style={styles.label}>Hauteur</Text>
        <Text style={styles.value}>{phare.hauteur} m</Text>
      </View>
      <Text style={styles.description}>{phare.description}</Text>
      <TouchableOpacity
        style={styles.bouton}
        onPress={() =>
          navigation.navigate("CameraScreen", { phareId: phare.id })
        }
      >
        <Text style={styles.boutonTexte}>Photographier ce phare</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  nom: { fontSize: 24, fontWeight: "bold", marginBottom: 4 },
  commune: { fontSize: 14, color: "#666", marginBottom: 20 },
  stat: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#eee",
    marginBottom: 20,
  },
  image: {
    width: "100%",
    height: 220,
    backgroundColor: "#eee",
    marginBottom: 16,
  },
  label: { color: "#888" },
  value: { fontWeight: "bold" },
  description: { fontSize: 15, lineHeight: 22, color: "#333" },
  bouton: {
  marginTop: 24,
  backgroundColor: '#007AFF',
  padding: 14,
  borderRadius: 10,
  alignItems: 'center',
},
boutonTexte: {
  color: 'white',
  fontWeight: 'bold',
  fontSize: 16,
},
});
