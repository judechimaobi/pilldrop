import React, { useState, useEffect, useContext } from 'react';
import { View, Text, Image, ImageBackground, Dimensions } from 'react-native';
import styles from './ProductCategories.style';
import { ScrollView, Pressable, FlatList } from 'react-native-gesture-handler';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useRouter } from 'expo-router';
// import axios from 'axios';
// import axios from 'axios';
import { getBaseURL } from '../../../utils/apiConfig';
import LoadingSkeleton from '../../../components/common/skeleton';
import { ProductContext } from '../../contexts/ProductContext';
import { LinearGradient } from 'expo-linear-gradient';
import { sortAlphabetically } from '../../../utils/helpers';



const { width } = Dimensions.get('window');
const numColumns = 4; // 4-column grid
const itemSpacing = 8; // spacing between items
const itemSize = (width - (numColumns + 1) * itemSpacing) / numColumns;

const CategoryItems = ({ item }) => {
  const router = useRouter();

  return (
    <Pressable style={styles.sectionBody}
      onPress={() =>
        router.push({
          pathname: "/(tabs)/category/",
          params: { item: item.category_name},
        })
      }
    >
      {/* require(item.image_url) */}
      <ImageBackground source={{ uri: item.image_url }}  style={[styles.image]} imageStyle={styles.imageStyle}>
      </ImageBackground>
      <Text style={styles.title} numberOfLines={2}>{item.category_name}</Text>
    </Pressable>
  )
}

const ProductCategories = () => {

  const router = useRouter();
  // const [categories, setCategories] = useState([]);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const { categories, loading } = useContext(ProductContext);

  const sortedCategories = sortAlphabetically(categories, 'category_name');

  const BASE_URL = getBaseURL();
  const SERVER_URL = BASE_URL+'/server';

  // useEffect(() => {
  //   fetchCategories();
  // }, []);
  
  // const fetchCategories = async () => {
  //   try {
  //     const response = await axios.get(`${SERVER_URL}/categories`);
  //     setCategories(response.data);
  //     setLoadingCategories(false);
  //   } catch (error) {
  //     console.error('Error fetching categories:', error.message);
  //     setLoadingCategories(false);
  //   }
  // };

  return (
    <View style={styles.container}>
      
      <View style={styles.sectionHeader}>
        <Text style={styles.sectionHeaderTitle}>Categories</Text>
        <Pressable style={styles.sectionHeaderBtn} onPress={()=> {router.push({pathname: "/(tabs)/category/"})}}>
          <Text style={styles.sectionHeaderBtnText}>See more</Text>
          <Ionicons name="chevron-forward" style={styles.arrowIcon} />
        </Pressable>
        
      </View>
      <LoadingSkeleton loading={loading}>
        <FlatList
          data={sortedCategories.splice(0, 8)}
          numColumns={4}
          renderItem={({ item }) => <CategoryItems item={item} />}
          keyExtractor={(item) => item.category_name}
          columnWrapperStyle={{ justifyContent: 'flex-start' }}
          showsVerticalScrollIndicator={false}
          // columnWrapperStyle={{
          //   justifyContent: 'space-between', // space items evenly in row
          // }}
        />
      </LoadingSkeleton>
    </View>
  )
}

export default ProductCategories