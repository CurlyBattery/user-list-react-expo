import {View, Text, Image, FlatList, StyleSheet} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";
import users from '../assets/users.json';

const imageMap: Record<string, any> = {
    man: require("../assets/images/man.png"),
    girl: require("../assets/images/girl.jpg"),
};

export default function HomeScreen() {
    const renderItem = ({item}) => {
        const source = imageMap[item.image];
        return (
            <View style={styles.item}>
                <Text style={styles.name}>{item.name}</Text>
                <Image source={source}  style={styles.avatar}/>
            </View>
        )
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <Text style={styles.title}>ListUser</Text>
            </View>
            <FlatList
                data={users}
                renderItem={renderItem}
                keyExtractor={item => item.id}
            />
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#919191'
    },
    header: {
        backgroundColor: '#6200EE'
    },
    title: {
        color: '#fff',
        fontSize: 20,
        fontWeight: '600'
    },
    item: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderBottomWidth: 1,
        gap: 10,
        borderBottomColor: '#ddd'
    },
    avatar :{
        width: 48,
        height: 48,
        borderRadius: 24,
        marginRight: 12
    },
    name: {
        fontSize: 16
    }
})
