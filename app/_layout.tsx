import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";
import { ThemeProvider } from "../contexts/themeContext";

export const unstable_settings = {
  anchor: "(auth)",
};

const RootLayout = () => {
  // const { colors } = useTheme();
  return (
    <ThemeProvider>
      {/* <View style={{ backgroundColor: colors.background }}> */}
      <Stack>
        {/* <Stack.Screen name="(auth)" options={{ headerShown: false }} /> */}
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack>
      <StatusBar style="auto" />
      {/* </View> */}
    </ThemeProvider>
  );
};

export default RootLayout;
