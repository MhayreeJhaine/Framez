import { Link, useRouter } from "expo-router";
import { useState } from "react";
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { ScaledSheet } from "react-native-size-matters";
import { useTheme } from "../../contexts/themeContext";

const Login = () => {
  const { colors } = useTheme();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    router.push("/(tabs)/feed");
  };
  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "android" ? "padding" : undefined}
    >
      <View style={[styles.container]}>
        <Image
          source={require("../../assets/images/framezLogo.png")}
          style={styles.logo}
        />

        <Text style={styles.title}>Welcome to Framez</Text>
        <Text style={[styles.subtitle, { color: colors.tertiary }]}>
          Log in to access personalised features
        </Text>

        <TextInput
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          style={styles.input}
        />
        <TextInput
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          style={styles.input}
          secureTextEntry
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={[styles.buttonText, { color: colors.authBtnText }]}>
            Sign in
          </Text>
        </TouchableOpacity>

        <View style={styles.link}>
          <Text style={styles.linkText}>Don’t have an account? </Text>
          <Link
            href="/(auth)/signup"
            style={[styles.signup, { color: colors.authBtn }]}
          >
            Sign up
          </Link>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
};
export default Login;

const styles = ScaledSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: "25@s",
  },
  logo: {
    alignSelf: "center",
    height: "160@s",
    width: "160@s",
  },
  title: {
    fontSize: "30@s",
    fontWeight: "700",
    marginBottom: "10@vs",
  },
  subtitle: {
    fontSize: "14@s",
    marginBottom: "30@vs",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: "8@s",
    padding: "12@s",
    marginBottom: "15@vs",
  },
  button: {
    backgroundColor: "#000",
    paddingVertical: "14@vs",
    borderRadius: "8@s",
    alignItems: "center",
    marginTop: "10@vs",
  },
  buttonText: {
    color: "#fff",
    fontSize: "16@s",
    fontWeight: "600",
  },
  link: {
    display: "flex",
    justifyContent: "center",
    flexDirection: "row",
    marginTop: "20@vs",
    fontSize: "16@s",
    color: "#ccc",
  },
  linkText: {
    fontSize: "14@s",
  },
  signup: {
    fontSize: "14@s",
    fontWeight: "600",
  },
});
