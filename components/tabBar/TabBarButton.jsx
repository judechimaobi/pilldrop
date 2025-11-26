import React from 'react';
import { View, Pressable, Text } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import AntDesign from '@expo/vector-icons/AntDesign';
import styles from './TabBar.style';
import { SIZES, COLORS } from '../../constants';
import CartBadge from '../cart/cartBadge/CartBadge';

export default function TabBarButton({ onPress, onLongPress, isFocused, routeName, color, label }) {
  const iconColor = isFocused ? COLORS.primary : '#222';
  const textColor = isFocused ? COLORS.primary : '#222';

  const icons = {
    home: (color) => <Ionicons name="home" size={SIZES.large} color={color} style={styles.tabItemIcon} />,
    category: (color) => <Ionicons name="grid-outline" size={SIZES.large} color={color} style={styles.tabItemIcon} />,
    orders: (color) => <Ionicons name="list" size={SIZES.large} color={color} style={styles.tabItemIcon} />,
    cart: (color) => <Ionicons name="cart-outline" size={SIZES.large} color={color} style={styles.tabItemIcon} />,
    profile: (color) => <Ionicons name="person-outline" size={SIZES.large} color={color} style={styles.tabItemIcon} />,
  };

  return (
    <Pressable onPress={onPress} onLongPress={onLongPress} style={styles.tabItem}>
      {routeName === 'cart' && <CartBadge />}
      <View>
        {icons[routeName](iconColor)}
      </View>
      <Text style={[{ color: textColor }, styles.tabItemText]}>
        {label}
      </Text>
    </Pressable>
  );
}
