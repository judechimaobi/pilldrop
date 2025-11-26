import { StyleSheet, Platform } from "react-native";

import { FONT, SIZES, COLORS } from "../../../constants";

const styles = StyleSheet.create({
  container: {
    // marginBottom: SIZES.small,
  },
  sectionHeader: {
    marginHorizontal: SIZES.small,
    paddingVertical: SIZES.small,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: 'center'
  },
  sectionHeaderTitle: {
    fontFamily: FONT.heavy,
    fontSize: SIZES.large,
    letterSpacing: -2,
  },
  sectionHeaderBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  arrowIcon: {
    color: COLORS.primary
  },
  sectionHeaderBtnText: {
    fontFamily: FONT.bold,
    fontSize: SIZES.small,
    color: COLORS.primary
  },

  sectionBody: {
    width: SIZES.xxLarge * 5,
    backgroundColor: COLORS.white,
    alignItems: 'left',
    marginRight: SIZES.small,
    marginLeft: SIZES.small,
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
});

export default styles;
