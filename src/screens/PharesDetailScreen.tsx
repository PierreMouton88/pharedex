import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Modal,
} from "react-native";
import { RouteProp, useRoute, useFocusEffect } from "@react-navigation/native";
import { PharesStackParamList } from "../types";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Image } from "expo-image";
import { useTheme } from "../context/ThemeContext";
import { useState, useCallback } from "react";
import { getCapturesByPhare } from "../database";
import { Capture } from "../types";
import * as Speech from 'expo-speech';


type Route = RouteProp<PharesStackParamList, "PharesDetail">;

export default function PharesDetailScreen() {
  const route = useRoute<Route>();
  const { phare } = route.params;
  const [photoVisible, setPhotoVisible] = useState(false);
  const [speaking, setSpeaking] = useState(false);

const lireDescription = () => {
  if (speaking) {
    Speech.stop();
    setSpeaking(false);
  } else {
    setSpeaking(true);
    Speech.speak(`${phare.nom}. ${phare.description}`, {
      language: 'fr',
      onDone: () => setSpeaking(false),
    });
  }
};
  type Nav = NativeStackNavigationProp<PharesStackParamList, "PharesDetail">;
  const navigation = useNavigation<Nav>();
  const { isDark } = useTheme();
  const [capture, setCapture] = useState<Capture | null>(null);

  useFocusEffect(
    useCallback(() => {
      getCapturesByPhare(phare.id).then((captures) => {
        setCapture(captures[0] ?? null);
      });
    }, [phare.id]),
  );

  return (
    <>
      <ScrollView contentContainerStyle={styles.container}>
        <Image source={{ uri: phare.imageUrl }} style={styles.image} />
        <Text style={[styles.nom, { color: isDark ? "#fff" : "#000" }]}>
          {phare.nom}
        </Text>
        <Text style={[styles.commune, { color: isDark ? "#aaa" : "#666" }]}>
          {phare.commune}, {phare.departement}
        </Text>
        <View
          style={[
            styles.stat,
            { borderBottomColor: isDark ? "#48484a" : "#eee" },
          ]}
        >
          <Text style={[styles.label, { color: isDark ? "#aaa" : "#888" }]}>
            Hauteur
          </Text>
          <Text style={[styles.value, { color: isDark ? "#fff" : "#000" }]}>
            {phare.hauteur} m
          </Text>
        </View>
        <Text style={[styles.description, { color: isDark ? "#ccc" : "#333" }]}>
          {phare.description}
        </Text>
        <TouchableOpacity
  style={[styles.boutonTTS, { backgroundColor: speaking ? '#FF3B30' : '#34C759' }]}
  onPress={lireDescription}
>
  <Text style={styles.boutonTexte}>
    {speaking ? '⏹ Arrêter' : '🔊 Écouter'}
  </Text>
</TouchableOpacity>
        <TouchableOpacity
          style={styles.bouton}
          onPress={() =>
            navigation.navigate("CameraScreen", { phareId: phare.id })
          }
        >
          <Text style={styles.boutonTexte}>Photographier ce phare</Text>
        </TouchableOpacity>
        {capture && (
          <View style={styles.maPhoto}>
            <Text style={[styles.label, { color: isDark ? "#aaa" : "#888" }]}>
              Ma photo
            </Text>
            <TouchableOpacity onPress={() => setPhotoVisible(true)}>
              <Image
                source={{ uri: capture.uri }}
                style={styles.photoCapturee}
              />
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
      <Modal visible={photoVisible} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setPhotoVisible(false)}
          activeOpacity={1}
        >
          <Image
            source={{ uri: capture?.uri }}
            style={styles.modalImage}
            contentFit="contain"
          />
        </TouchableOpacity>
      </Modal>
    </>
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
    backgroundColor: "#007AFF",
    padding: 14,
    borderRadius: 10,
    alignItems: "center",
  },
  boutonTexte: {
    color: "white",
    fontWeight: "bold",
    fontSize: 16,
  },
  maPhoto: {
    marginTop: 24,
  },
  photoCapturee: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    marginTop: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.95)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalImage: {
    width: "100%",
    height: "100%",
  },
  boutonTTS: {
  marginTop: 12,
  padding: 14,
  borderRadius: 10,
  alignItems: 'center',
},
});
