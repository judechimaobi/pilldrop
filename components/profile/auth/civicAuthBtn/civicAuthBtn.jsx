// AuthScreen.jsx
import React, { useContext, useRef, useEffect } from "react";
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  Alert,
  Image,
} from "react-native";
import { CivicAuthContext } from "../../../contexts/CivicAuthContext";
import { COLORS, FONT, SIZES } from "../../../../constants";
import { useRouter } from 'expo-router';
import { AuthContext } from "../../../contexts/AuthContext";
import LottieView from 'lottie-react-native';

function AuthBtn ({ onPress, disabled = false, children }) {
  return (
    <Pressable
      // style={[styles.button, disabled && styles.buttonDisabled]}
      activeOpacity={0.7}
      onPress={disabled ? undefined : onPress}
      disabled={disabled}
    >
      <View style={[styles.button, disabled && styles.buttonDisabled]}>
        <Image
          source={require('../../../../assets/icons/google-logo.png')}
          style={styles.civicBtnIcon}
        />
        <Text style={[styles.buttonText, disabled && styles.buttonTextDisabled]}>
          {children}
        </Text>
      </View>

      {/* <View style={styles.socialIconsBox}>
        <Image
          source={require('../../../../assets/icons/google-logo.png')}
          style={styles.iconBtn}
        />
        <Image
          source={require('../../../../assets/icons/facebook-logo.png')}
          style={styles.iconBtn}
        />
      </View> */}
    </Pressable>
  );
}

export function CivicAuthBtn({ handleSignIn }) {
  const { civicState } = useContext(AuthContext);
  return (
    <View style={styles.container}>
      <View style={styles.buttonContainer}>
        <AuthBtn onPress={handleSignIn} disabled={civicState.isAuthenticated}>
          {civicState.isLoading || civicState.isAuthenticated ? 
            <LottieView
              source={require('../../../../assets/loaders/loader.json')}
              autoPlay
              loop
              style={[styles.loaderIcon, civicState.isLoading || civicState.isAuthenticated ? { display: 'flex' } : { display: 'none' }]}
              speed={4}
            />
          :
           "Google"}
        </AuthBtn>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    justifyContent: "center",
  },
  content: {
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 25,
    fontWeight: "bold",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    textAlign: "center",
    opacity: 0.8,
  },
  buttonContainer: {
    paddingHorizontal: 20,
  },
  button: {
    width: '100%',
    flexDirection: 'row',
    gap: SIZES.xSmall,
    justifyContent: "center",
    backgroundColor: "#fff",
    paddingVertical: SIZES.small,
    paddingHorizontal: SIZES.large,
    borderRadius: SIZES.xSmall,
    // marginBottom: SIZES.xSmall / 2,
    alignItems: "center",
    borderWidth: 1,
    borderColor: COLORS.grayLight,
    fontFamily: FONT.bold,
  },
  civicBtnIcon: {
    // alignItems: 'flex-start',
    width: SIZES.xLarge,
    height: SIZES.xLarge,
  },
  iconBtn: {
    // alignItems: 'center',
    width: SIZES.medium,
    height: SIZES.medium,
  },
  socialIconsBox: {
    flex: 1,
    flexDirection: 'row',
    gap: SIZES.xSmall / 2, 
    justifyContent: 'center',
  },
  buttonDisabled: {
    backgroundColor: "#ccc",
    opacity: 0.6,
  },
  buttonText: {
    fontFamily: FONT.bold,
    color: COLORS.black,
    fontSize: SIZES.medium,
  },
  buttonTextDisabled: {
    color: "#666",
  },
  loadingText: {
    fontSize: 18,
    textAlign: "center",
  },
  loaderIcon: {
    width: SIZES.xxLarge,
    height: SIZES.xxLarge,
    alignSelf: 'center',
  },
  userInfo: {
    alignItems: "center",
    marginBottom: 40,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  userText: {
    fontSize: 18,
    fontWeight: "500",
    marginBottom: 8,
  },
  emailText: {
    fontSize: 16,
    opacity: 0.7,
  },
});
