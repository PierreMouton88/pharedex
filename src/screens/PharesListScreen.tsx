import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { PharesStackParamList, Phare } from "../types";
import phares from "../data/phares.json";
import { useState, useCallback, useRef } from "react";
import { useFocusEffect } from "@react-navigation/native";
import { getCaptures } from "../database";
import { Capture } from "../types";
import { useTheme } from "../context/ThemeContext";
import { Image } from "expo-image";
import { Audio } from "expo-av";

type Nav = NativeStackNavigationProp<PharesStackParamList, "PharesList">;

const { width } = Dimensions.get("window");
const CARD_SIZE = width / 3;

export default function PharesListScreen() {
  const navigation = useNavigation<Nav>();
  const [capturedIds, setCapturedIds] = useState<Set<string>>(new Set());
  const { isDark } = useTheme();
  const soundRef = useRef<Audio.Sound | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const toggleMusique = async () => {
    if (isPlaying) {
      await soundRef.current?.stopAsync();
      await soundRef.current?.unloadAsync();
      soundRef.current = null;
      setIsPlaying(false);
    } else {
      const { sound } = await Audio.Sound.createAsync(
        require("../../assets/pokerap.mp3"),
      );
      soundRef.current = sound;
      setIsPlaying(true);
      await sound.playAsync();
    }
  };
  useFocusEffect(
    useCallback(() => {
      getCaptures().then((captures) => {
        setCapturedIds(new Set(captures.map((c) => c.phareId)));
      });
    }, []),
  );
  return (
    <FlatList
      data={phares as Phare[]}
      keyExtractor={(item) => item.id}
      numColumns={3}
      ListHeaderComponent={
        <View style={styles.header}>
          <Text style={[styles.compteur, { color: isDark ? "#ccc" : "#555" }]}>
            {capturedIds.size} / {phares.length} capturés
          </Text>
          <TouchableOpacity onPress={toggleMusique}>
            <Text style={styles.musique}>{isPlaying ? "⏹" : "🎵"}</Text>
          </TouchableOpacity>
        </View>
      }
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.card}
          onPress={() => navigation.navigate("PharesDetail", { phare: item })}
        >
          <Image source={{ uri: item.imageUrl }} style={styles.image} />
          {capturedIds.has(item.id) && (
            <View style={styles.badge}>
              <Text style={styles.badgeTexte}>✓</Text>
            </View>
          )}
          <Text
            style={[styles.nom, { color: isDark ? "#fff" : "#000" }]}
            numberOfLines={2}
          >
            {" "}
            {item.nom}
          </Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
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
  badge: {
    position: "absolute",
    top: 4,
    right: 4,
    backgroundColor: "#34C759",
    borderRadius: 10,
    width: 20,
    height: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  badgeTexte: {
    color: "white",
    fontSize: 12,
    fontWeight: "bold",
  },
  header: {
    padding: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  compteur: {
    fontSize: 14,
    color: "#555",
    fontWeight: "600",
  },
  musique: {
  fontSize: 24,
},
});
