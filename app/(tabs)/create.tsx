import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import { Image, Text, TextInput, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScaledSheet } from "react-native-size-matters";

export default function CreatePost() {
  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={styles.container}>
        <View>
          <FontAwesome6 name="x" size={24} color="black" />
          <Text style={styles.title}>Create Post</Text>
        </View>
        <View>
          <Image
            source={{ uri: "https://i.pravatar.cc/150?img=3" }}
            // style={styles.avatar}
          />
          <View>
            <TextInput
              placeholder="What's on your mind?"
              style={styles.input}
            />
          </View>
        </View>

        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Upload Image (soon)</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.buttonSubmit}>
          <Text style={styles.buttonText}>Post</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = ScaledSheet.create({
  container: { flex: 1, padding: "20@s" },
  title: { fontSize: "24@s", fontWeight: "700", marginBottom: "20@vs" },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: "8@s",
    padding: "12@s",
    marginBottom: "20@vs",
  },
  button: {
    backgroundColor: "#eee",
    paddingVertical: "14@vs",
    borderRadius: "8@s",
    alignItems: "center",
    marginBottom: "10@vs",
  },
  buttonSubmit: {
    backgroundColor: "#000",
    paddingVertical: "14@vs",
    borderRadius: "8@s",
    alignItems: "center",
  },
  buttonText: { color: "#fff", fontWeight: "600", fontSize: "16@s" },
});
