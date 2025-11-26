// screens/LoginScreen.js
import React, { useState } from 'react';
import { RecoverPasswordScreen } from '../../../../../components';
import { SafeAreaView } from "react-native";
import { Stack } from "expo-router";
import { COLORS, SIZES, FONT } from '../../../../../constants';

const RecoverPassword = ({ navigation }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightWhite }}>
					<Stack.Screen
						options={{
							headerStyle: { backgroundColor: COLORS.lightWhite },
							headerShadowVisible: false,
							// headerRight: ({ color, size }) => (
							// 	<Ionicons name="settings-outline" size={SIZES.xLarge} color={COLORS.white} />
							// ),
							headerTitle: "",
							headerTitleAlign: "center",
							headerTitleStyle: { fontFamily: FONT.bold, fontSize: SIZES.medium, color: COLORS.white },
						}}
					/>

				{/* <ScrollView showsVerticalScrollIndicator={false}> */}
					<RecoverPasswordScreen />
				{/* </ScrollView> */}

      </SafeAreaView>
    );
};

export default RecoverPassword;
