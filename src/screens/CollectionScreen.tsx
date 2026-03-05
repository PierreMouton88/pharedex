import { useState, useCallback } from "react";
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  Dimensions,
  Modal,
  TouchableOpacity,
} from "react-native";
import { useFocusEffect } from "@react-navigation/native";
import { getCaptures } from "../database";
import { Capture, Phare } from "../types";
import phares from "../data/phares.json";
import { Image } from "expo-image";
import { useTheme } from "../context/ThemeContext";

const { width } = Dimensions.get("window");
const CARD_SIZE = width / 3;

export default function CollectionScreen() {
  const [captures, setCaptures] = useState<Capture[]>([]);
  const { isDark } = useTheme();
  const [photoVisible, setPhotoVisible] = useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      getCaptures().then(setCaptures);
    }, []),
  );

  if (captures.length === 0) {
    return (
      <View style={styles.vide}>
        <Text style={[styles.videTexte, { color: isDark ? "#aaa" : "#888" }]}>
          Aucune capture pour l'instant.
        </Text>
        <Text style={[styles.videTexte, { color: isDark ? "#aaa" : "#888" }]}>
          Photographiez des phares !
        </Text>
      </View>
    );
  }

  return (
    <>
      <FlatList
        data={captures}
        keyExtractor={(item) => item.id.toString()}
        numColumns={3}
        renderItem={({ item }) => {
          const phare = (phares as Phare[]).find((p) => p.id === item.phareId);
          return (
            <TouchableOpacity
              style={[
                styles.card,
                { borderColor: isDark ? "#48484a" : "#ddd" },
              ]}
              onPress={() => setPhotoVisible(item.uri)}
            >
              <Image source={{ uri: item.uri }} style={styles.image} />
              <Text
                style={[styles.nom, { color: isDark ? "#fff" : "#000" }]}
                numberOfLines={2}
              >
                {phare?.nom ?? item.phareId}
              </Text>
            </TouchableOpacity>
          );
        }}
      />
      <Modal visible={photoVisible !== null} transparent animationType="fade">
        <TouchableOpacity
          style={styles.modalOverlay}
          onPress={() => setPhotoVisible(null)}
          activeOpacity={1}
        >
          <Image
            source={{ uri: photoVisible ?? "" }}
            style={styles.modalImage}
            contentFit="contain"
          />
        </TouchableOpacity>
      </Modal>
    </>
  );
}

const styles = StyleSheet.create({
  vide: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  videTexte: {
    color: "#888",
    fontSize: 15,
  },
  card: {
    width: CARD_SIZE,
    height: CARD_SIZE,
    borderWidth: 1,
    borderColor: "#ddd",
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "70%",
    backgroundColor: "#eee",
  },
  nom: {
    fontSize: 9,
    fontWeight: "bold",
    textAlign: "center",
    padding: 2,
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
});
