import React, { useState, useEffect, useRef } from 'react'; 
import { View, Text, Image, TextInput, Pressable, Animated, StyleSheet } from 'react-native'; 
import Ionicons from '@expo/vector-icons/Ionicons'; 
import { useCart } from '../../components/contexts/CartContext'; 
import LoadingSkeleton from '../common/skeleton'; 
import { formatCurrency } from '../../utils/helpers'; 
import { COLORS, FONT, SIZES } from "../../constants";

const ProductCard = ({
  item,
  onPress,
  nameField = "name",
  stylesOverride = {},
  index
}) => {
  const { cart, updateCart } = useCart();

  // Build cart key using product_id only
  const cart_item_id = item.product_id;

  // Get current quantity if exists
  const cartItem = cart[cart_item_id];
  const [currentQuantity, setCurrentQuantity] = useState(cartItem?.quantity || 0);

  useEffect(() => {
    setCurrentQuantity(cart[cart_item_id]?.quantity || 0);
  }, [cart, cart_item_id]);

  // Add product to cart
  const addProductToCart = () => {
    const newCart = {
      ...cart,
      [cart_item_id]: {
        product_id: item.product_id,
        name: item.name,
        price: item.price || 0,
        image_url: item.image_url,
        quantity: (cart[cart_item_id]?.quantity || 0) + 1,
      },
    };
    updateCart(newCart);
  };

  // Remove product from cart
  const removeProductFromCart = () => {
    if (!cart[cart_item_id]) return;

    if (cart[cart_item_id].quantity > 1) {
      const newCart = {
        ...cart,
        [cart_item_id]: {
          ...cart[cart_item_id],
          quantity: cart[cart_item_id].quantity - 1,
        },
      };
      updateCart(newCart);
    } else {
      const newCart = { ...cart };
      delete newCart[cart_item_id];
      updateCart(newCart);
    }
  };

  // Animation
  const translateY = useRef(new Animated.Value(30)).current;
  const opacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(translateY, {
        toValue: 0,
        duration: 500,
        delay: typeof index === "number" ? index * 100 : 0,
        useNativeDriver: true,
      }),
      Animated.timing(opacity, {
        toValue: 1,
        duration: 250,
        delay: typeof index === "number" ? index * 100 : 0,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Pressable
      style={[styles.sectionBody, stylesOverride.sectionBody]}
      onPress={() => onPress?.(item)}
    >
      <Image
        source={{ uri: item.image_url }}
        style={[styles.image, stylesOverride.image]}
      />

      <View style={[styles.productDetailBox, stylesOverride.productDetailBox]}>
        <Text style={[styles.productName, stylesOverride.productName]} numberOfLines={1}>{item.name || item.product}dfd</Text>
        <Text style={[styles.productCategory, stylesOverride.productCategory]} numberOfLines={1} > {item.category} </Text>
      </View>

      <View style={[styles.sectionFooter, stylesOverride.sectionFooter]}>
        <View style={[styles.priceBox, stylesOverride.priceBox]}>
          <Text style={[styles.price, stylesOverride.price]} numberOfLines={1}>
            {formatCurrency(item.price)}
          </Text>
        </View>

        {currentQuantity > 0 ? (
          <View style={{ flexDirection: 'row', alignItems: 'center' }}>
            <Pressable style={styles.sectionBtn} onPress={removeProductFromCart}>
              <Ionicons name="remove" size={20} style={styles.sectionBtnText} />
            </Pressable>
            <Text  style={styles.qtyText}>{currentQuantity}</Text>
            <Pressable style={styles.sectionBtn} onPress={addProductToCart}>
              <Ionicons name="add" size={20} style={styles.sectionBtnText} />
            </Pressable>
          </View>
        ) : (
          <Pressable style={styles.sectionBtn} onPress={addProductToCart}>
            <Ionicons name="add" size={20} style={styles.sectionBtnText} />
          </Pressable>
        )}
      </View>
    </Pressable>
  );
};


const styles = StyleSheet.create({
  sectionBody: {
    flex: 1,
    width: SIZES.xxLarge * 5,
    backgroundColor: COLORS.white,
    alignItems: 'left',
    marginRight: SIZES.xSmall / 2,
    marginLeft: SIZES.xSmall / 2,
    borderRadius: SIZES.small,
    marginBottom: SIZES.xSmall,
    padding: SIZES.small,
    borderWidth: .3,
    borderColor: COLORS.gray,
  },
  image: {
    width: "100%",
    height: SIZES.xxLarge * 3,
    borderRadius: SIZES.small,
    marginBottom: SIZES.xSmall / 4
  },
  productName: {
    textAlign: 'left',
    fontFamily: FONT.bold,
    fontSize: SIZES.medium,
    maxWidth: SIZES.xLarge * 4.1,
    color: COLORS.black,
  },
  productCategory: {
    textAlign: 'left',
    fontFamily: FONT.regular,
    fontSize: SIZES.small,
    color: COLORS.gray,
    // maxWidth: SIZES.xLarge * 4.1,
  },
  productDetailBox: {
    // paddingHorizontal: SIZES.small
  },
  qty: {
    textAlign: 'left',
    fontFamily: FONT.regular,
    fontSize: SIZES.small,
    color: COLORS.gray,
  },
  sectionFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: SIZES.xSmall / 2
  },
  price: {
    textAlign: 'left',
    fontFamily: FONT.heavy,
    fontSize: SIZES.xxLarge / 2,
    color: COLORS.primary,
    letterSpacing: -1,
    paddingVertical: 0,
    
  },
  priceBox: {
    flex: 1,
  },
  currency: {
    textAlign: 'left',
    fontFamily: FONT.bold,
    fontSize: SIZES.xSmall,
    color: COLORS.primary,
    marginBottom: -SIZES.xSmall / 2
  },
  sectionBtn: {
    backgroundColor: COLORS.primary,
    padding: SIZES.small / 2,
    borderRadius: SIZES.xSmall / 1.5,
    color: COLORS.white,
    flexDirection: 'row',
    gap: 5,
    alignItems: 'center'
  },
  sectionBtnIcon: {
    color: COLORS.white,
  },

  sectionBtnText: {  
    textAlign: 'center',
    color: COLORS.white,
    textTransform: 'uppercase',
  },
  qtyText: {  
    padding: SIZES.xSmall,
    fontFamily: FONT.bold,
    textAlign: 'center',
    color: COLORS.black,
    textTransform: 'uppercase',
  },
});

// export default ProductCard;
export default React.memo(ProductCard);