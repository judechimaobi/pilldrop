import React from 'react';
import { View, Text, StyleSheet, Animated, Dimensions, Platform, Pressable} from 'react-native';
import { COLORS, FONT, SIZES } from '../../../constants';
import { useRouter } from 'expo-router';
import { Image } from 'expo-image';
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');
const ITEM_SIZE = Platform.OS === 'ios' ? width * 0.72 : width * 0.74;


export default function SectionItem ({ item, scrollX, index, SPACING, ITEM_SIZE, EMPTY_ITEM_SIZE }) {
  const router = useRouter();

  if (!item.image) {
    return <View style={{ width: EMPTY_ITEM_SIZE }} />;
  }

	return (
		<View style={[styles.sectionContainer, {width: ITEM_SIZE}]}>
			<Animated.View style={[styles.container, 
				{
					marginHorizontal: SPACING, 
					padding: SPACING * 1.5,
				}]
			}>
				{/* <View style={styles.container}> */}
					<View style={styles.leftContainer}>
						{item.description && <Text style={styles.subtitle}>{item.description}</Text>}
						<Text style={styles.title}>{item.title}</Text>
						<Pressable style={styles.btn}>
							{ item.id === 1 ? <Ionicons name='logo-whatsapp' size={20} color={COLORS.white} /> : null}
							<Text style={styles.btnText}>
								{item.ctaText}
							</Text>
						</Pressable>
					</View>
					<Image source={item.image} style={[styles.image]} />
				{/* </View> */}
			</Animated.View>
		</View>
	)
}

const styles = StyleSheet.create({
	sectionContainer: {
		justifyContent: "flex-start",
	},
	container: {
		flexDirection: 'row',
		justifyContent: "flex-start",
		gap: SIZES.large,
		backgroundColor: COLORS.lightPrimary,
		borderRadius: SIZES.large,
		paddingVertical: SIZES.large,
		paddingHorizontal: SIZES.large,
		// marginBottom: SIZES.xxLarge * 2,
	},
	leftContainer: {
		gap: SIZES.xSmall / 3,
		width: '60%',
	},
	subtitle: {
		fontSize: SIZES.medium,
		color: COLORS.grayDark,
		fontFamily: FONT.regular,
	},
	title: {
		fontSize: SIZES.large,
		// letterSpacing: 1.01 / 4,
		fontFamily: FONT.bold,
		color: COLORS.black,
	},
	btn: {
		flexDirection: 'row',
		alignItems: 'center',
		alignSelf: 'flex-start', // makes it fit content width
		paddingVertical: SIZES.small,
		paddingHorizontal: SIZES.large,
		backgroundColor: COLORS.secondary,
		borderRadius: SIZES.xxLarge,
		gap: SIZES.medium / 2.5,
		marginTop: SIZES.small,
	},
	btnText: {
		fontFamily: FONT.bold,
		color: COLORS.white,
	},
	image: {
		borderRadius: SIZES.medium,
		width: 100,
		height: 100,
		borderColor: '#fff',
		contentFit: 'cover',
		// backgroundColor: 'red',
		margin: 0,
	},
})