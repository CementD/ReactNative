import { SafeAreaView } from "react-native-safe-area-context";
import { View, Image, StyleSheet, Text, TouchableOpacity } from "react-native";
import { Link } from "expo-router";

export default function About() {
    return (
        <SafeAreaView style={styles.main_view}>
            <View style={styles.card}>
                
                <View style={styles.row}>
                    <Image
                        style={styles.image}
                        source={require("../assets/images/my_photo.jpg")}
                    />

                    <View style={styles.info}>
                        <Text style={styles.name}>Semen Domin</Text>
                        <Text style={styles.age}>17 y. o.</Text>
                    </View>
                </View>

                <View style={styles.details}>
                    <Text style={styles.detailText}>
                        Born: 2008, Ukraine
                    </Text>
                    <Text style={styles.detailText}>
                        Hobbies: Coding, reading, gaming
                    </Text>
                    <Text style={styles.detailText}>
                        Favorite programming language: C#
                    </Text>
                </View>
            </View>
            <TouchableOpacity style={styles.button}>
                <Link href={"/"} style={styles.link}>Back</Link>
            </TouchableOpacity>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    main_view: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "black"
    },
    card: {
        backgroundColor: "white",
        padding: 20,
        borderRadius: 20,
        width: "90%"
    },
    row: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 15
    },
    image: {
        width: 140,
        height: 140,
        borderRadius: 70,
        marginRight: 20
    },
    info: {
        justifyContent: "center"
    },
    name: {
        fontSize: 25,
        fontWeight: "800"
    },
    age: {
        fontSize: 16,
        color: "gray",
        marginTop: 5
    },
    details: {
        marginTop: 10
    },
    detailText: {
        fontSize: 16,
        marginBottom: 6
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
});
