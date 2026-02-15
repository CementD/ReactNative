import { Link } from "expo-router";
import { Text, View, StyleSheet, TouchableOpacity } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Index() {
  return (
    <SafeAreaView style={styles.main_view}>
      <View style={styles.view}>
        <Text style={[styles.text, styles.title]}>First Lesson App</Text>
        <Text style={styles.text}>This is the first howework app about me</Text>
        <Text style={styles.text}>If you want to know more about me, click the link below</Text>
        
        <TouchableOpacity style={styles.button}>
          <Link href={"/about"} style={styles.link}>About me</Link>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  main_view: {
    flex: 1,
    backgroundColor: "black",
    justifyContent: "center"
  },
  view: {
    justifyContent: "center",
    alignItems: "center"
  },
  text: {
    color: "white",
    textAlign: "center"
  },
  title: {
    fontSize: 40,
    marginBottom: 50,
    textDecorationLine: "underline",
    fontWeight: "700"
  },
  button: {
    marginTop: 40,
    backgroundColor: "white",
    width: 150,
    borderRadius: 30
  },
  link: {
    textAlign: "center",
    fontSize: 20
  }
})