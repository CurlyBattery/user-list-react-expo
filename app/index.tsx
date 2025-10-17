import {View, Text, Image, FlatList} from "react-native";
import {SafeAreaView} from "react-native-safe-area-context";

const users = [
    { id: '1', name: 'Man Superman'},
    { id: '2', name: 'Sweet Girl'},
    { id: '3', name: 'Sina Weibo'},
    { id: '4', name: 'QQ'},
    { id: '5', name: 'Qween 2'},
    { id: '6', name: 'UC Browser'},
]

export default function HomeScreen() {
    const renderItem = ({item}) => (
        <View>
            <Text>{item.name}</Text>
        </View>
    );

    return (
        <SafeAreaView>
            <View>
                <Text>ListUser</Text>
            </View>
            <FlatList
                data={users}
                renderItem={renderItem}
                keyExtractor={item => item.id}
            />
        </SafeAreaView>
    )
}