import { React, useState, useEffect, useContext } from 'react';
import { View, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useCart } from '../../../components/contexts/CartContext';
import { AuthContext } from '../../../components/contexts/AuthContext';

import styles from './CartScreen.style';
import { SIZES } from '../../../constants';
import CartFooter from './../cartFooter/CartFooter';
import CartEmpty from '../cartEmpty/CartEmpty';
import CartListItem from '../cartListItem/CartListItem';

// ✅ Utility: Format Currency
const formatCurrency = (amount) => {
  return `₦${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
};

// ✅ Utility: Discounted price calculator
const calculateDiscountedPrice = (price, discountPercentage) => {
  if (isNaN(price) || isNaN(discountPercentage)) {
    return { originalPrice: price || 0, finalPrice: price || 0, discountAmount: 0, discountPercentage: 0 };
  }
  const discountAmount = (price * discountPercentage) / 100;
  const finalPrice = price - discountAmount;
  return { originalPrice: price, discountPercentage, discountAmount, finalPrice };
};

// Totals calculator
const calculateCartTotals = (cartArray) => {
  let totalWithoutDiscount = 0;
  let totalWithDiscount = 0;

  cartArray.forEach(item => {
    const originalPrice = parseFloat(item?.price) || 0;
    const quantity = parseFloat(item?.quantity) || 1;
    const finalPrice = item?.discountedPrice?.finalPrice || originalPrice;

    totalWithoutDiscount += originalPrice * quantity;
    totalWithDiscount += finalPrice * quantity;
  });

  // VAT & Fees
  const percentageShippingFee = totalWithoutDiscount * 0.01;
  const transactionFee = totalWithoutDiscount * 0.02;
  const vatOnFee = transactionFee * 0.075;
  const flutterwaveTotalFee = transactionFee + vatOnFee; 

  const shippingFee = 2000 + percentageShippingFee + flutterwaveTotalFee;

  return {
    totalWithoutDiscount,
    totalWithDiscount,
    shippingFee,
    grandTotalWithoutDiscount: totalWithoutDiscount + shippingFee,
    grandTotalWithDiscount: totalWithDiscount + shippingFee
  };
};

const CartScreen = () => {
  const { user } = useContext(AuthContext);
  const { targetTab } = useLocalSearchParams();
  const router = useRouter();

  const { cart, updateCart } = useCart();

  // Convert cart object → array
  const cartArray = Object.values(cart).map(item => ({
    ...item,
    discountedPrice: calculateDiscountedPrice(
      parseFloat(item?.price) || 0,
      parseFloat(item?.discount) || 0
    )
  }));

  const cartTotals = calculateCartTotals(cartArray);

  console.log(cart);
  return (
    <>
      {cartArray.length === 0 ? (
        <CartEmpty />
      ) : (
        <View style={{ flex: 1 }}>
          <ScrollView
            showsVerticalScrollIndicator={false}
            style={{ flex: 1, padding: SIZES.medium, paddingTop: 0 }}
          >
            {cartArray.map((item) => (
              <CartListItem 
                key={item?.cart_item_id}
                item={item}
                updateCart={updateCart}
              />
            ))}
          </ScrollView>

          <CartFooter
            cartTotals={cartTotals}
            btnText={'Proceed to checkout'}
            btnRoute={'/(tabs)/cart/checkOut'}
            screen="cart"
          />
        </View>
      )}
    </>
  );
};

export default CartScreen;























// import { React, useState, useEffect, useContext } from 'react';
// import { View, Text, Image } from 'react-native';
// import styles from './CartScreen.style';
// import { Pressable, ScrollView } from 'react-native-gesture-handler';
// import Ionicons from '@expo/vector-icons/Ionicons';
// import { COLORS, SIZES } from '../../../constants';
// import CartFooter from './../cartFooter/CartFooter';
// import { useLocalSearchParams, useRouter } from 'expo-router';
// import { useCart } from '../../../components/contexts/CartContext';
// import CartTabs from '../cartTabs/CartTabs';
// import CartEmpty from '../cartEmpty/CartEmpty';
// import CartListItem from '../cartListItem/CartListItem';
// import CartBundleItem from '../cartBundleItem/CartBundleItem';
// import LottieView from 'lottie-react-native';
// import { getBaseURL } from '../../../utils/apiConfig';

// import { AuthContext } from '../../../components/contexts/AuthContext';
// import axios from 'axios';

// const BASE_URL = getBaseURL();
// const SERVER_URL = `${BASE_URL}/server`;

// // Group items by type_name and aggregate their quantities
// const groupCartItems = (cart) => {
//   const groupedItems = {};
//   Object.values(cart).forEach((item) => {
//     // Ensure that item.price and item.quantity are numbers
//     if (groupedItems[item?.type_name]) {
//       groupedItems[item?.type_name].quantity += item?.quantity;
//     } else {
//       groupedItems[item?.type_name] = { ...item };
//     }
//   });
//   return Object.values(groupedItems);
// };


// const formatCurrency = (amount) => {
//   return `\u20A6${amount.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",")}`;
// };


// const CartScreen = () => {
//   const { user } = useContext(AuthContext);
//   const router = useRouter();
//   const { targetTab } = useLocalSearchParams();
//   // const [selectedTab, setSelectedTab] = useState(targetTab ? targetTab : 1);
//   const [selectedTab, setSelectedTab] = useState(1);
//   const [currentOrders, setCurrentOrders] = useState([]);
//   const [activeOrders, setActiveOrders] = useState([]);
//   const [orderHistory, setOrderHistory] = useState([]);
//   const { cart, updateCart } = useCart();
//   const [isEmpty, setIsEmpty] = useState(true);
//   const groupedItems = groupCartItems(cart);
  
//   const subtotal = groupedItems.reduce((total, item) => {
//     const itemTotal = parseFloat(item.price) * (item?.quantity || 0); 
//     return total + (isNaN(itemTotal) ? 0 : itemTotal);
//   }, 0);
//   // const shippingFee = 1500 + (0.25 * subtotal);
//   // const vat = subtotal * 0.075; // 7.5% VAT
//   // const totalAmount = subtotal + shippingFee + vat;

//   console.log("CART: ", cart);

//   const calculateDiscountedPrice = (price, discountPercentage) => {
//     // Validate inputs
//     if (isNaN(price) || isNaN(discountPercentage)) {
//       throw new Error("Invalid input: Both price and discountPercentage should be numbers.");
//     }
//     if (price < 0 || discountPercentage < 0 || discountPercentage > 100) {
//       throw new Error("Invalid values: Price should be positive and discount should be between 0 and 100.");
//     }
  
//     // Calculate the discounted price
//     const discountAmount = (price * discountPercentage) / 100;
//     const finalPrice = price - discountAmount;
  
//     return {
//       originalPrice: price,
//       discountPercentage,
//       discountAmount,
//       finalPrice
//     };
//   };

//   // const cartArray = Object.values(cart);
//   // Update cart items with discounted prices
//   const cartArray = Object.values(cart).map(item => ({
//     ...item,
//     discountedPrice: calculateDiscountedPrice(
//       parseFloat(item?.price) || 0,
//       parseFloat(item?.discount) || 0
//     )
//   }));
  
//   // console.log("Cart Array: ", cartArray);

//   const calculateCartTotals = (cartArray) => {
//     let subtotalWithoutDiscount = 0;
//     let subtotalWithDiscount = 0;
//     let totalWithoutDiscount = 0;
//     let totalWithDiscount = 0;
  
//     cartArray.forEach(item => {
//       const originalPrice = parseFloat(item?.price) || 0;
//       const quantity = parseFloat(item?.quantity) || 1;
//       const finalPrice = item?.discountedPrice?.finalPrice || originalPrice;
//       // Calculate subtotals (excluding quantity)
//       subtotalWithoutDiscount += originalPrice;
//       subtotalWithDiscount += finalPrice;
//       // Calculate totals (including quantity)
//       totalWithoutDiscount += originalPrice * quantity;
//       totalWithDiscount += finalPrice * quantity;
//     });
  
//     // VAT (7.5%) calculations
//     const vatWithoutDiscount = totalWithoutDiscount * 0.075;
//     const vatWithDiscount = totalWithDiscount * 0.075;
  
//     // Shipping Fee
//     const percentageShippingFee = totalWithoutDiscount * 0.01;
//     const transactionFee = totalWithoutDiscount * 0.02;
//     const vatOnFee = transactionFee * 0.075;
//     // Flutterwave fee is 2% of all the money
//     const flutterwaveTotalFee = transactionFee + vatOnFee; 

//     const shippingFee = 2000 + percentageShippingFee + flutterwaveTotalFee;
//     // Final Total with VAT & Shipping
//     // const grandTotalWithoutDiscount = totalWithoutDiscount + vatWithoutDiscount + shippingFee;
//     // const grandTotalWithDiscount = totalWithDiscount + vatWithDiscount + shippingFee;
//     const grandTotalWithoutDiscount = totalWithoutDiscount + shippingFee;
//     const grandTotalWithDiscount = totalWithDiscount + shippingFee;
  
//     return {
//       subtotalWithoutDiscount,
//       subtotalWithDiscount,
//       totalWithoutDiscount,
//       totalWithDiscount,
//       vatWithoutDiscount,
//       vatWithDiscount,
//       shippingFee,
//       grandTotalWithoutDiscount,
//       grandTotalWithDiscount
//     };
//   };
//   // Calculate totals
//   const cartTotals = calculateCartTotals(cartArray);

//   return (
//     <>
//       {cartArray.length === 0 ? (
//         <CartEmpty />
//       ) : (
//         <View style={{ flex: 1 }}>
//           <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1, padding: SIZES.medium, paddingTop: 0 }}>
//             {
//               cartArray.map((item) => {
//                 return <CartListItem key={item?.cart_item_id} item={item} updateCart={updateCart} />
//               })
//             }
//           </ScrollView>
//           <CartFooter 
//             cartTotals={cartTotals}
//             btnText={'Proceed to checkout'} btnRoute={'/(tabs)/cart/checkOut'}
//             screen="cart"
//           />
//         </View>
//       )}
//     </>
//   );
// };

// export default CartScreen;
