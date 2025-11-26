import React, { useState, useRef, useContext } from 'react';
import { View, Text, Animated, Platform, Dimensions, FlatList } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
import { BundleContext } from '../../contexts/BundleContext';
import { COLORS, SIZES } from "../../../constants";
import styles from './RecentlyViewed.style';
import LoadingSkeleton from '../../common/skeleton';
import { Image } from 'expo-image';
import { formatCurrency , shuffleArray} from '../../../utils/helpers';
import { ProductContext } from '../../contexts/ProductContext';


const { width } = Dimensions.get('window');

const RecentItems = ({ item, favourite, setFavourite, router }) => {
  if (!item?.image_url) return null;

  return (
    <Pressable
      style={styles.listItem}
      onPress={() =>
        router.push({
          pathname: "/productDetails",
          params: { item: encodeURIComponent(JSON.stringify(item)) },
        })
      }
    >
      {/* Left: Image */}
      <Image source={{ uri: item.image_url }} style={styles.listImage} />

      {/* Middle: Text */}
      <View style={styles.listTextContainer}>
        <Text style={styles.productName} numberOfLines={2}>
          {item.name}
        </Text>
        <Text style={styles.subtitle} numberOfLines={2}>
          {item.description}
        </Text>
        <Text style={styles.price} numberOfLines={1}>{formatCurrency(3400)}</Text>
      </View>

      {/* Right: Actions */}
      <View style={styles.listActions}>
        <Pressable style={styles.sectionBtn}>
          <Ionicons
            name="add"
            size={SIZES.xLarge / 2}
            style={styles.plusIcon}
          />
        </Pressable>
      </View>
    </Pressable>
  );
};


const RecentlyViewed = () => {
  const { products, loading } = useContext(ProductContext);
  const router = useRouter();
  const scrollX = useRef(new Animated.Value(0)).current;
  const [favourite, setFavourite] = useState();


  return (
    <View style={styles.container}>
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionHeaderTitle}>Recently viewed</Text>
        <Pressable style={styles.sectionHeaderBtn} onPress={() => router.push({ pathname: "/(tabs)/bundles/" })}>
          <Text style={styles.sectionHeaderBtnText}>See more</Text>
          <Ionicons name="chevron-forward" style={styles.arrowIcon} />
        </Pressable>
      </View>

      <LoadingSkeleton loading={loading}>
        <FlatList
          data={shuffleArray(products).slice(0, 5)}
          scrollEventThrottle={16}
          overScrollMode="never"
          contentContainerStyle={{
            paddingHorizontal: SIZES.small,
          }}
          keyExtractor={(item) => item.product_id}
          renderItem={({ item, index }) => (
            <RecentItems
              item={item}
              favourite={favourite}
              setFavourite={setFavourite}
              router={router}
              index={index}
            />
          )}
        />
      </LoadingSkeleton>
    </View>
  );
};

export default RecentlyViewed;
