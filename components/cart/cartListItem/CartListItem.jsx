import React, { useState, useEffect } from 'react';
import { View, Text, Image, TextInput, TouchableOpacity, Pressable } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useCart } from '../../contexts/CartContext';
import styles from './CartListItem.style';
import { formatCurrency } from '../../../utils/helpers';


const CartListItem = ({ item }) => {
  const { cart, updateCart, setCart, removeItemFromCart } = useCart();


  // const cartItem = item?.cart_item_id;
  // const [currentQuantity, setCurrentQuantity] = useState(item?.quantity || 0);

  // const [currentQuantity, setCurrentQuantity] = useState(cart[item.product_id].quantity || 0);

  
  
  useEffect(() => {
    setCurrentQuantity(cart[item.product_id].quantity || 0);
  }, [cart]); // Re-run when cart updates
  
  // Increment quantity
  const addToCart = (item) => {
    setCart((prevCart) => {
      console.log("item"); 
      const existingItem = prevCart[item.product_id];
      return;
      
      if (existingItem) {
        // Item already in cart → update quantity
        return {
          ...prevCart,
          [item.product_id]: {
            ...existingItem,
            quantity: existingItem.quantity + 1,
          },
        };
      } else {
        // Item not in cart → add new one
        return {
          ...prevCart,
          [item.product_id]: {
            ...item,
            quantity: 1,
          },
        };
      }
    });
  };
  
  const cart_item_id = item.product_id;
  const cartItem = cart[cart_item_id];
  const [currentQuantity, setCurrentQuantity] = useState(cartItem?.quantity || 0);
  console.log(currentQuantity);
  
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

  // Decrement quantity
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

// console.log(item.discountedPrice.discountAmount); return;
  return (
    item.discountedPrice.discountAmount != 0) ? (
      // DISCOUNTED
      <View style={styles.itemContainer}>
        <Image
          source={{ uri : item.image_url }}
          style={styles.itemImage}
        />
        <View style={styles.rightSectionBox}>
          <View style={styles.detailBox}>
            <Text style={styles.itemTitle}>{item.name}</Text>
            <Text style={styles.itemDetails}>{item.unit}</Text>

            <View style={styles.priceAndPercentageBox}>
              <Text style={styles.finalPrice}>
                {`\u20A6${item.discountedPrice.finalPrice}`} x {item.quantity}
              </Text>
                <Text style={styles.discountPercentage}>-{item.discount}%</Text>
            </View>
            <Text style={styles.normalPrice}>Instead of {`\u20A6${item.discountedPrice.originalPrice}`} x {item.quantity}</Text>
          </View>
          <View style={styles.inputSection}>
          
            <TouchableOpacity style={styles.deleteIconBox} onPress={() => removeItemFromCart(item.cart_item_id)}>
              <Ionicons name='trash' size={20} style={styles.deleteIcon} />
            </TouchableOpacity>
          </View>
        </View>
          <Text style={styles.discountAmount}>You are saving {`\u20A6${item.discountedPrice.discountAmount * item.quantity}`}</Text>
      </View>
    ) : (
      <View style={styles.itemContainer}>
        <Image
          source={{ uri : item.image_url }}
          style={styles.itemImage}
        />

        <View style={styles.centerSectionBox}>
          <View style={styles.detailBox}>
            <Text style={styles.itemTitle}>{item.name}</Text>
            <Text style={styles.itemDetails}>{item.name}</Text>

            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Pressable style={styles.sectionBtn} onPress={removeProductFromCart}>
                <Ionicons name="remove" size={20} style={styles.sectionBtnIcon} />
              </Pressable>
              <Text  style={styles.qtyText}>{currentQuantity}</Text>
              <Pressable style={styles.sectionBtn} onPress={addProductToCart}>
                <Ionicons name="add" size={20} style={styles.sectionBtnIcon} />
              </Pressable>
            </View>
          </View>
        </View>

        <View style={styles.rightSectionBox}>
          <Text style={styles.itemTitle}>{ formatCurrency(item.price * item.quantity)}</Text>
          <Text style={styles.itemDetails}>{ formatCurrency(item.price)} each</Text>
          <View style={styles.inputSection}>
            <TouchableOpacity style={styles.deleteIconBox} onPress={() => removeItemFromCart(item.product_id)}>
              <Ionicons name='trash' size={20} style={styles.deleteIcon} />
            </TouchableOpacity>
          </View>
        </View>
      </View>
    )
};

export default CartListItem;
