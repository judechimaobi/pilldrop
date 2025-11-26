import react from "react";
import { View, SafeAreaView } from "react-native";
import { Stack } from "expo-router";
import { COLORS, SIZES, FONT } from '../../../constants';
import { CheckOutScreen } from '../../../components';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';


const OrderStatus = () => {
	const router = useRouter();
	return (
		
		<SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightWhite }}>
			<Stack.Screen 
					options = {{
					headerStyle: { backgroundColor: COLORS.lightWhite },
					headerShadowVisible: false,
					headerLeft: ({color, size}) => (<Ionicons 
						name="chevron-back-outline" 
						size={SIZES.xLarge} 
						color={color} 
						onPress={router.back} />),
					headerTitle: "Checkout",
					headerTitleAlign: "center",
					headerTitleAlign: "center",
					headerTitleStyle: {fontFamily: FONT.bold, fontSize: SIZES.medium, color: COLORS.black},
					}} 
			/> 

			<View style={{flex:1, paddingTop: 0}}>
				<CheckOutScreen />
			</View>


		</SafeAreaView>
	)
}
export default OrderStatus