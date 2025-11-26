import react from "react";
import { View, SafeAreaView } from "react-native";
import { Stack, useLocalSearchParams } from "expo-router";
import { COLORS, SIZES, FONT } from '../../../constants';
import { CategoriesScreen } from '../../../components';
import Ionicons from '@expo/vector-icons/Ionicons';
import { SafeAreaProvider } from "react-native-safe-area-context";
import { useRouter } from "expo-router";


export default function Index () {
  const router = useRouter();
	const { item } = useLocalSearchParams();
	// console.log(item); return;
	// if (item) {
	// 	const category = JSON.parse(item);
	// }

    return (
        <SafeAreaProvider>
            <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightWhite }}>
                <Stack.Screen 
                    options = {{
                    headerStyle: { backgroundColor: COLORS.lightWhite },
                    headerShadowVisible: false,
                    // headerLeft: () => (<ScreenHeaderBtn iconurl={icons.menu} dimension="60%" />),
                    headerRight: ({ color }) => {                
                      return (
                        <Ionicons
                          name="notifications"
                          size={SIZES.xLarge}
                          color={color}
                          onPress={() => router.push("/notifications")} // Navigate on press
                        />
                      );
                    },
                    headerTitle: "Category",
                    headerTitleAlign: "center",
                    headerTitleStyle: {fontFamily: FONT.bold, fontSize: SIZES.medium, color: COLORS.black},
                    }} 
                /> 
                  <View style={{flex:1, paddingTop: 0}}>
                    <CategoriesScreen targetCategoryTab={item || null} />
                  </View>
            </SafeAreaView>
        </SafeAreaProvider>
    )
}