import React from 'react';
import { View, SafeAreaView } from 'react-native';
import { Stack, router, useLocalSearchParams } from 'expo-router';
import Ionicons from 'react-native-vector-icons/Ionicons';
import { COLORS, SIZES, FONT } from "../../constants";
import { PromoScreen } from '../../components';

const Promo = () => {
	const { item } = useLocalSearchParams();
	const itemDetails = JSON.parse(item);
	// console.log(itemDetails);

return (
	<SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightWhite }}>
		<Stack.Screen 
			options = {{
				headerHeight: 150,
				headerShown: true,
				headerTransparent: true,
				headerLeft: ({color, size}) => (<Ionicons 
					name="chevron-back-outline" 
					size={SIZES.xLarge} 
					color={color} 
					onPress={router.back} />),
				headerTitle: itemDetails.title,
				headerTitleAlign: "center",
				headerTitleStyle: {fontFamily: FONT.bold, fontSize: SIZES.medium, color: COLORS.black},
			}}
		/> 

		{/* <ScrollView showsVerticalScrollIndicator={false}> */}
			<View style={{flex:1,paddingTop: SIZES.xxLarge * 2 }}>
				<PromoScreen itemDetails={itemDetails} />
      </View>
		{/* </ScrollView> */}
			{/* <FooterSection /> */}
	</SafeAreaView>

)}
export default Promo