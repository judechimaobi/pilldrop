import { StyleSheet } from "react-native";

import { FONT, SIZES, COLORS } from "../../constants";

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    // bottom: 140,
  },
  itemContainer: {
    flex: 1,
    backgroundColor: COLORS.black,
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: COLORS.darkWhite,
    marginBottom: SIZES.small,
    borderRadius: SIZES.small,
  },
  
  itemImage: {
    width: '35%',
    height: 'auto',
    resizeMode: 'cover',
    borderRadius: SIZES.small,
  },
  rightSectionBox: {
    flex: 1,
    alignItems:'center',
    flexDirection: 'row',
    padding: SIZES.small
  },
  detailBox: {
    // backgroundColor: COLORS.primary,
    flex: 1,
    flexDirection: 'column',
    gap: 15,
  },
  itemTitle: {
    fontFamily: FONT.heavy,
    fontSize: SIZES.xxLarge / 2.3,
  },
  itemDetails: {
    fontFamily: FONT.regular,
    fontSize: SIZES.small,
    color: COLORS.gray,
    // marginBottom: SIZES.small
  },
  itemPrice: {
    fontFamily: FONT.bold,
    fontSize: SIZES.small,
    color: COLORS.black,
  },
  deleteIconBox: {
    padding: SIZES.medium / 2,
    borderRadius: SIZES.large / 2,
    borderColor: '#fff',
    borderWidth: 1,
    backgroundColor: '#ffe3e3',
  },
  deleteIcon: {
    color: COLORS.grayDark
  },




  orderContainer: {
    width: '100%',
    backgroundColor: COLORS.white,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    padding: SIZES.small,
    borderRadius: SIZES.small,
    marginBottom: SIZES.medium,

  },
  orderDetailsBox: {

  },
  detailText: {
    fontFamily: FONT.regular,
    fontSize: SIZES.large / 2,
    color: COLORS.gray,
    lineHeight: 20,
  },
  trackOrderBtn: {
    backgroundColor: COLORS.primary,
    padding: SIZES.small / 2,
    paddingHorizontal: SIZES.small,
    borderRadius: SIZES.xSmall / 2,
  },
  trackOrderBtnText: {
    textTransform: 'uppercase',
    fontFamily: FONT.bold,
    fontSize: SIZES.large / 2,
    textAlign: 'center',
    color: COLORS.white,
  },

  noOrdersContainer: {
    flex: 1,
  },
  innerContainer: {
    width: '100%',
  },
  // noOrdersContainer: {
    
  //   // backgroundColor: COLORS.white,
  //   margin: SIZES.large,
  //   borderRadius: SIZES.medium,
  //   padding: SIZES.large
  // },
  emptyImage: {
    width: '100%',
    marginTop: SIZES.large,
    alignSelf: 'center',
    height: '250',
    borderRadius: SIZES.small,
  },
  noOrdersTitleText: {
    width: '70%',
    alignSelf: 'center',
    paddingVertical: SIZES.large,
    fontFamily: FONT.heavy,
    fontSize: SIZES.xLarge,
    textAlign: 'center',
    color: COLORS.black,
  },
  noOrdersDesc: {
    width: '80%',
    alignSelf: 'center',
    textAlign: 'center',
    lineHeight: 20,
    paddingBottom: SIZES.large,
    fontFamily: FONT.regular,
    fontSize: SIZES.medium,
    color: COLORS.gray,
    marginBottom: SIZES.small,
  },
  btn: {
    // width: '70%',
    alignSelf: 'center',
    padding: SIZES.xSmall,
    borderRadius: SIZES.small / 2,
    borderWidth: 1,
    borderColor: COLORS.primary,
  },
  btnText: {
    fontFamily: FONT.heavy,
    fontSize: SIZES.small,
    color: COLORS.primary,
    textAlign: 'center',
  },




  listContainer: {
    flex: 1,
    marginBottom: SIZES.xxLarge * 2,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  trackOrderBtn: {
    padding: SIZES.xSmall / 2,
    borderWidth: 1,
    borderColor: COLORS.primary,
    borderRadius: SIZES.xSmall / 4,
    color: COLORS.primary, 
  },
  trackOrderBtnText: {
    color: COLORS.primary, 
  },

  orderDetailFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: SIZES.xSmall,
    borderBottomWidth: 0.5,
    borderBottomColor: COLORS.gray,
  },
  text: {
    fontFamily: FONT.regular,
    fontSize: SIZES.small,
    color: '#555',
    marginBottom: 2,
  },
  pending: {
    color: COLORS.alert,
  },
  completed: {
    color: COLORS.primary,
  },
  paymentStatus: {
    fontSize: SIZES.small,
    fontWeight: 'bold',
    marginTop: 5,
  },
  paid: {
    color: COLORS.primary,
  },
  unpaid: {
    color: COLORS.error,
  },






  card: {
    flexDirection: "row", // 2 columns
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#fff",
    borderRadius: SIZES.xSmall,
    padding: SIZES.small,
    marginVertical: SIZES.small,
    gap: SIZES.small,
    
  },
  orderDetailBox: {
    flex: 1,
    paddingRight: SIZES.small,
  },
  orderTitle: {
    fontFamily: FONT.heavy,
    fontSize: SIZES.medium,
    color: COLORS.black,
    marginBottom: 4,
  },
  orderId: {
    fontFamily: FONT.regular,
    color: "#444",
  },
  status: {
    padding: SIZES.xSmall / 3,
    borderRadius: SIZES.xSmall / 3,
    backgroundColor: COLORS.alert,
    fontFamily: FONT.regular,
    alignSelf: "flex-start",
    color: COLORS.white,
    marginTop: 2,
  },
  statusDelivered: {
    padding: SIZES.xSmall / 3,
    borderRadius: SIZES.xSmall / 3,
    backgroundColor: COLORS.primary,
    fontFamily: FONT.regular,
    alignSelf: "flex-start",
    color: COLORS.white,
    marginTop: 2,
  },
  date: {
    fontFamily: FONT.regular,
    fontSize: SIZES.xSmall,
    color: COLORS.gray,
    marginTop: 2,
  },
  imageSide: {
    width: 90,
    height: 90,
    borderRadius: SIZES.small,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
  },
});


export default styles;
