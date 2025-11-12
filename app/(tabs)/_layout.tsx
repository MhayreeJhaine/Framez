import AntDesign from "@expo/vector-icons/AntDesign";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { Tabs } from "expo-router";
import { View } from "react-native";
import { ScaledSheet } from "react-native-size-matters";
import { useTheme } from "../../contexts/themeContext";

const TabLayout = () => {
  const { colors } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.activeIcon,
        tabBarInactiveTintColor: colors.inactiveIcon,
      }}
    >
      <Tabs.Screen
        name="feed"
        options={{
          tabBarIcon: ({ color }) => (
            <Ionicons name="mail-open" size={30} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="create"
        options={{
          tabBarIcon: ({ color, focused }) => (
            <View
              style={[
                styles.floatingIcon,
                focused && { backgroundColor: colors.activeIcon },
              ]}
            >
              <AntDesign
                name="plus"
                size={24}
                color={focused ? "#ededf7ff" : "#e7ebf0ff"}
              />
            </View>
          ),
        }}
      />

      <Tabs.Screen
        name="profile"
        options={{
          tabBarIcon: ({ color }) => (
            <MaterialIcons name="person-outline" size={30} color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabLayout;

const styles = ScaledSheet.create({
  tabBar: {
    height: "63@s",
    // borderTopLeftRadius: 35,
    // borderTopRightRadius: 35,
    elevation: 15,
    position: "absolute",
    paddingTop: "10@s",
    borderTopWidth: 0,
    shadowColor: "#D3D3D3", // Shadow color for iOS
    shadowOffset: { width: 0, height: 4 }, // Shadow offset for iOS
    shadowOpacity: 0.1, // Shadow opacity for iOS
    shadowRadius: 10, // Shadow radius for iOS
  },
  floatingIcon: {
    position: "absolute",

    backgroundColor: "#aeaeb0ff",
    width: "60@s",
    height: "40@s",
    borderRadius: "8@s",
    elevation: 5, // Adds shadow on Android
    shadowColor: "#000", // Adds shadow on iOS
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    alignItems: "center",
    justifyContent: "center",
  },

  floatingIconActive: {
    // backgroundColor: ,
  },

  tabBarItem: {
    justifyContent: "center", // Center content vertically
    alignItems: "center", // Center content horizontally
    paddingVertical: 15,
  },

  tabBarIcon: {
    justifyContent: "center", // Center the icon vertically
    alignItems: "center", // Center the icon horizontally
  },
});
