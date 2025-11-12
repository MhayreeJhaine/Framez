import Feather from "@expo/vector-icons/Feather";
import FontAwesome5 from "@expo/vector-icons/FontAwesome5";
import FontAwesome6 from "@expo/vector-icons/FontAwesome6";
import Ionicons from "@expo/vector-icons/Ionicons";
import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import Octicons from "@expo/vector-icons/Octicons";
import { FlatList, Image, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ScaledSheet } from "react-native-size-matters";
import { useTheme } from "../../contexts/themeContext";

const dummyPosts = [
  {
    id: "1",
    user: "Jane Doe",
    userImg: "https://picsum.photos/401",

    image: "https://picsum.photos/400",
    caption: "Aesthetic vibes ✨",
    time: "1d",
    numOfLikes: 4,
    numOfComments: 7,
    numOfReposts: 10,
    numOfShares: 17,
  },
  {
    id: "2",
    user: "John Smith",
    userImg: "https://picsum.photos/400",
    image: "https://picsum.photos/401",
    caption: "Weekend chill 🌿",
    time: "1d",
    numOfLikes: 4,
    numOfComments: 7,
    numOfReposts: 10,
    numOfShares: 17,
  },
  {
    id: "3",
    user: "Jane Doe",
    userImg: "https://picsum.photos/401",
    image: "https://picsum.photos/400",
    caption: "Aesthetic vibes ✨jkhjwjbjwjchbvjhbxhbv vc hbhgv",
    time: "3h",
    numOfLikes: 9,
    numOfComments: 3,
    numOfReposts: 8,
    numOfShares: 56,
  },
];

export default function Feed() {
  const { colors } = useTheme();
  return (
    <SafeAreaView style={styles.container}>
      <View style={[styles.header, styles.row]}>
        <TouchableOpacity>
          <MaterialIcons name="menu-open" size={24} color="black" />
        </TouchableOpacity>
        <Image
          source={require("../../assets/images/framezLogo.png")}
          style={styles.logo}
        />
        <TouchableOpacity>
          <FontAwesome5 name="search" size={20} color="black" />
        </TouchableOpacity>
      </View>
      <FlatList
        data={dummyPosts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.post}>
            <View style={[styles.postHeader, styles.row]}>
              <View style={[styles.row]}>
                <Image source={{ uri: item.userImg }} style={styles.userImg} />
                <View>
                  <View style={[styles.uH, styles.row]}>
                    <Text style={styles.user}>{item.user}</Text>
                    <Text style={[styles.time, { color: colors.inactiveIcon }]}>
                      {item.time}
                    </Text>
                  </View>
                  <View style={styles.captionContainer}>
                    <Text style={styles.caption}>{item.caption}</Text>
                  </View>
                  <View style={styles.imgContainer}>
                    <Image source={{ uri: item.image }} style={styles.image} />
                    <View style={[styles.iC, styles.row]}>
                      <TouchableOpacity style={[styles.row, styles.iN]}>
                        <FontAwesome5 name="heart" size={20} color="black" />
                        <Text>{item.numOfLikes}</Text>
                      </TouchableOpacity>

                      <TouchableOpacity style={[styles.row, styles.iN]}>
                        <Octicons
                          name="comment-discussion"
                          size={24}
                          color="black"
                        />
                        <Text>{item.numOfComments}</Text>
                      </TouchableOpacity>

                      <TouchableOpacity style={[styles.row, styles.iN]}>
                        <FontAwesome6 name="retweet" size={20} color="black" />
                        <Text>{item.numOfReposts}</Text>
                      </TouchableOpacity>

                      <TouchableOpacity style={[styles.row, styles.iN]}>
                        <Feather name="send" size={20} color="black" />
                        <Text>{item.numOfShares}</Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                </View>
              </View>
              <Ionicons name="ellipsis-horizontal" size={20} color="black" />
            </View>
            <View style={[styles.hr, { backgroundColor: colors.tertiary }]} />
          </View>
        )}
        // style={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = ScaledSheet.create({
  container: {
    flex: 1,
    paddingBottom: "50@s",
    overflowX: "hidden",
  },
  row: {
    flexDirection: "row",
  },
  header: {
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: "4@s",
    paddingHorizontal: "10@s",
    position: "fixed",
  },
  logo: {
    width: "60@s",
    height: "60@s",
  },

  post: {
    marginBottom: "20@vs",
  },

  postHeader: {
    justifyContent: "space-between",
    paddingHorizontal: "10@s",
  },
  userImg: {
    height: "38@s",
    width: "38@s",
    borderRadius: "19@s",
  },
  uH: {
    alignItems: "center",
    gap: "5@s",
  },
  user: {
    fontWeight: "bold",
    fontSize: "16@s",
    paddingLeft: "10@s",
    paddingTop: "2@s",
  },
  time: {
    fontWeight: "500",
    paddingTop: "1@s",
  },
  imgContainer: {
    width: "85%",
  },
  image: {
    width: "100%",
    height: "270@vs",
    borderRadius: "8@s",
  },

  iC: {
    paddingTop: "10@s",
    justifyContent: "space-between",
  },
  iN: {
    gap: "7@s",
    alignItems: "center",
  },

  captionContainer: {
    width: 300,
    paddingLeft: "8@s",
    paddingBottom: "8@s",
    paddingTop: "2@s",
  },
  caption: {
    fontSize: "14@s",
    color: "#333",
  },
  hr: {
    height: "1@s",
    marginTop: "20@s",
    // marginVertical: "4@s",
  },
});
