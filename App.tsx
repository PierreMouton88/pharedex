import { useEffect } from "react";
import {
  NavigationContainer,
  DarkTheme,
  DefaultTheme,
} from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import PharesStack from "./src/navigation/PharesStack";
import CollectionScreen from "./src/screens/CollectionScreen";
import { initDB } from "./src/database";
import { ThemeProvider, useTheme } from "./src/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import ParametresScreen from "./src/screens/ParametresScreen";

const Tab = createBottomTabNavigator();
const AnthraciteTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    background: "#2c2c2e",
    card: "#3a3a3c",
    border: "#48484a",
  },
};
function AppNavigator() {
  const { isDark } = useTheme();

  return (
    <NavigationContainer theme={isDark ? AnthraciteTheme : DefaultTheme}>
      <Tab.Navigator>
        <Tab.Screen
          name="Pharédex"
          component={PharesStack}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="flash" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Collection"
          component={CollectionScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="images" size={size} color={color} />
            ),
          }}
        />
        <Tab.Screen
          name="Paramètres"
          component={ParametresScreen}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="settings-outline" size={size} color={color} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  useEffect(() => {
    initDB();
  }, []);

  return (
    <ThemeProvider>
      <AppNavigator />
    </ThemeProvider>
  );
}
