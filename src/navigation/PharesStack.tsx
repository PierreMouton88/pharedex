import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { PharesStackParamList } from "../types";
import CameraScreen from "../screens/CameraScreen";

import PharesListScreen from "../screens/PharesListScreen";
import PharesDetailScreen from "../screens/PharesDetailScreen";

const Stack = createNativeStackNavigator<PharesStackParamList>();

export default function PharesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="PharesList" component={PharesListScreen} />
      <Stack.Screen name="PharesDetail" component={PharesDetailScreen} />
      <Stack.Screen name="CameraScreen" component={CameraScreen} />
    </Stack.Navigator>
  );
}
