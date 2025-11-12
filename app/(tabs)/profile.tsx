import { FlatList, Image, Text, View } from "react-native";
import { ScaledSheet } from "react-native-size-matters";

const userPosts = [
  { id: "1", image: "https://picsum.photos/400" },
  { id: "2", image: "https://picsum.photos/401" },
];

export default function Profile() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri: "https://i.pravatar.cc/150?img=3" }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Jane Doe</Text>
        <Text style={styles.email}>janedoe@gmail.com</Text>
      </View>

      <FlatList
        data={userPosts}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Image source={{ uri: item.image }} style={styles.postImage} />
        )}
      />
    </View>
  );
}

const styles = ScaledSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  header: { alignItems: "center", marginVertical: "20@vs" },
  avatar: { width: "80@s", height: "80@s", borderRadius: "40@s" },
  name: { fontSize: "18@s", fontWeight: "600", marginTop: "10@vs" },
  email: { fontSize: "14@s", color: "#777" },
  postImage: { width: "48%", height: "180@vs", margin: "1%" },
});
