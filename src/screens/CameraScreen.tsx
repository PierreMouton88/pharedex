import { useRef } from "react";
import { sauvegarderCapture } from "../database";
import { View, TouchableOpacity, Text, StyleSheet, Alert } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import * as FileSystem from "expo-file-system/legacy";
import { useRoute, useNavigation, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { PharesStackParamList } from "../types";

type Route = RouteProp<PharesStackParamList, "CameraScreen">;
type Nav = NativeStackNavigationProp<PharesStackParamList, "CameraScreen">;

export default function CameraScreen() {
  const route = useRoute<Route>();
  const navigation = useNavigation<Nav>();
  const { phareId } = route.params;

  const [permission, requestPermission] = useCameraPermissions();
  const cameraRef = useRef<CameraView>(null);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text>L'accès à la caméra est nécessaire</Text>
        <TouchableOpacity style={styles.bouton} onPress={requestPermission}>
          <Text style={styles.boutonTexte}>Autoriser</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const prendrePhoto = async () => {
    try {
      if (!cameraRef.current) return;

      const photo = await cameraRef.current.takePictureAsync({
        skipProcessing: true,
      });
      if (!photo) return;

      const destination = `${FileSystem.documentDirectory}phare_${phareId}_${Date.now()}.jpg`;

      await FileSystem.copyAsync({ from: photo.uri, to: destination });
      await sauvegarderCapture(phareId, destination);

      await new Promise((resolve) => setTimeout(resolve, 600));
      navigation.goBack();
    } catch (e) {
      Alert.alert("Erreur", String(e));
    }
  };

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera} ref={cameraRef} />
      <TouchableOpacity style={styles.boutonCapture} onPress={prendrePhoto}>
        <View style={styles.cercle} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  center: { flex: 1, alignItems: "center", justifyContent: "center", gap: 16 },
  bouton: { backgroundColor: "#007AFF", padding: 12, borderRadius: 8 },
  boutonTexte: { color: "white", fontWeight: "bold" },
  boutonCapture: {
    position: "absolute",
    bottom: 40,
    alignSelf: "center",
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "rgba(255,255,255,0.3)",
    alignItems: "center",
    justifyContent: "center",
  },
  cercle: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: "white",
  },
});
