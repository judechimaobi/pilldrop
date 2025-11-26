import react from "react";
import { Text, View, ScrollView, SafeAreaView } from "react-native";
import { Stack } from "expo-router";
import { COLORS, SIZES } from '../../../constants';
import { Search, ProductCategories } from '../../../components';

export default function Index () {
    return (
        
        <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightWhite }}>
            <Stack.Screen 
                options = {{
                headerStyle: { backgroundColor: COLORS.lightWhite },
                headerShadowVisible: false,
                // headerLeft: () => (<ScreenHeaderBtn iconurl={icons.menu} dimension="60%" />),
                // headerRight: () => (<ScreenHeaderBtn iconurl={icons.profile} dimension="60%" />),
                headerTitle: "Product page",
                }} 
            /> 



            <ScrollView showsVerticalScrollIndicator={false}>
                <View style={{flex:1, padding: SIZES.medium}}>
                    
                        <Text>This is the product page</Text>
                    
                <Search />
                <ProductCategories />
                </View>
            </ScrollView>
        </SafeAreaView>
    )
}