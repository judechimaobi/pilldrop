import React, { useState, useCallback, useContext } from "react";
import { RefreshControl, Text, View, FlatList, SafeAreaView, Image } from 'react-native';
import { Stack, useRouter } from "expo-router";
import { COLORS, SIZES, FONT } from '../../../constants';
import { WelcomeBanner, PopularProducts, ProductCategories, RecentlyViewed, SearchBar } from '../../../components';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Ionicons from '@expo/vector-icons/Ionicons';
import LottieView from 'lottie-react-native';
import { AuthContext } from '../../../components/contexts/AuthContext';
import { ProductContext } from "../../../components/contexts/ProductContext";
import { BundleContext } from '../../../components/contexts/BundleContext';

export default function Index () {
  const router = useRouter();
  const { user } = useContext(AuthContext);

  const [refreshing, setRefreshing] = useState(false);

  const {
    refreshProducts,
    fetchCategories,
  } = useContext(ProductContext);
  const { refreshBundles } = useContext(BundleContext);

  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    try {
      await Promise.all([
        refreshProducts(),
        fetchCategories(true),
        refreshBundles(),
      ]);
    } catch (err) {
      console.warn("Refresh failed:", err);
    } finally {
      setRefreshing(false);
    }
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: COLORS.lightWhite }}>
        <Stack.Screen 
          options={{
            headerShown: true,
            headerStyle: { backgroundColor: COLORS.lightWhite },
            headerShadowVisible: false,
            headerTitle: "", // Empty so no default title overlaps
            headerLeft: () => (
              <View style={{ flexDirection: "row", alignItems: "center", paddingVertical: SIZES.large }}>
                <Image
                  source={{ uri: user?.profile_image || "https://placehold.net/3-800x600.png" }}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    marginRight: 10,
                  }}
                />
                <View>
                  <Text
                    style={{
                      fontFamily: FONT.bold,
                      fontSize: SIZES.medium,
                      color: COLORS.black,
                    }}
                  >
                    {user?.first_name || "Angel Chiamaka"}
                  </Text>
                  <Text
                    style={{
                      fontFamily: FONT.regular,
                      fontSize: SIZES.small,
                      color: COLORS.gray,
                    }}
                  >
                    How are you feeling today?
                  </Text>
                </View>
              </View>
            ),
            headerRight: () => (
              <Ionicons
                name="notifications"
                size={SIZES.xLarge}
                color={COLORS.black}
                onPress={() => router.push("/notifications")}
              />
            ),
          }} 
        />


    <FlatList
      data={[]} // no actual list items, everything is in the header
      keyExtractor={(_, index) => index.toString()}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl
          refreshing={refreshing}
          onRefresh={onRefresh}
          colors={[COLORS.primary, "#9Bd35A"]}
          tintColor={COLORS.primary}
          title="Refreshing..."
        />
      }
      ListHeaderComponent={
        <View style={{ flex: 1, paddingBottom: SIZES.xLarge * 2 }}>
          <SearchBar />
          <WelcomeBanner />
          <ProductCategories />
          <PopularProducts />
          <RecentlyViewed />
        </View>
      }
    />
      </SafeAreaView> 
    </SafeAreaProvider>
  );
}
