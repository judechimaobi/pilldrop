import { StyleSheet } from "react-native";
// import { itemSize, itemSpacing } from './ProductCategories';
import { FONT, SIZES, COLORS } from "../../../constants";

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
    margin: SIZES.large / 2,
    marginBottom: SIZES.xLarge,
    width: 80,
    height: 80,
    overflow: 'hidden',
    borderRadius: 10,
  },

  image: {
    width: '100%',
    height: '100%',
    justifyContent: 'flex-end',
  },
  imageStyle: {
    borderRadius: SIZES.small,
  },
  gradient: {
    width: '100%',
    height: '100%',
    position: 'absolute',
    bottom: 0,
    justifyContent: 'flex-end',
    padding: SIZES.small,
    borderRadius: SIZES.small,
  },
  title: {
    color: COLORS.black,
    fontSize: SIZES.small,
    textAlign: 'center',
    fontFamily: FONT.bold,
    lineHeight: SIZES.small,
    flexWrap: 'wrap',
  },



});

export default styles;
