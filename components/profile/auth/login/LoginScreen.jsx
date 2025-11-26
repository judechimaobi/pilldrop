import React, { useState, useEffect, useContext, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Image,
} from 'react-native';
import LottieView from 'lottie-react-native';
import styles from './LoginScreen.style';
import { ScrollView } from 'react-native-gesture-handler';
import Ionicons from '@expo/vector-icons/Ionicons';
import { Redirect, useRouter } from 'expo-router';
import { CivicAuthBtn } from '../civicAuthBtn/civicAuthBtn';
import { AuthContext } from '../../../../components/contexts/AuthContext';
import ErrorMessage from '../../../../components/common/form/ErrorMessage';
import validateForm from '../../../../utils/validateForm';
import { useNotifications } from '../../../../components/contexts/NotificationContext';
import { COLORS } from '../../../../constants';




const LoginScreen = () => {
  const { sendPushNotification } = useNotifications();
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [civicLoading, setCivicLoading] = useState(false);
  const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
  const [formMessage, setFormMessage] = useState();
  const [formFieldErrors, setFormFieldErrors] = useState();
  const [isError, setIsError] = useState(false);
  const [formValidated, setFormValidated] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [messageType, setMessageType] = useState();
  const { login, user, loading: authLoading, loginWithCivic, civicState } = useContext(AuthContext);



  if (user) {
    return <Redirect href="/(tabs)/profile" />;
  }

  const handleBlur = (field) => {
    const credentials = { email: email };
    const requiredFields = ['email', 'password'];

    const errors = validateForm(credentials, requiredFields);

    if (Object.keys(errors).length > 0) {
      setFormFieldErrors(errors);
    } else {
      // console.log('All fields are valid.', errors);
      setFormValidated(true);
    }
  }

  // Handle login with password
  const handleLogin = async () => {
    if (!formValidated) {
      setFormMessage('Please enter details correctly.');
      setIsError(true);
      setMessageType('error');
      return
    }
    setLoading(true);
    const credentials = { email: email, password: password };
    try {
      await login(credentials);
      setMessageType('success')
      setFormMessage('Login successful');
      sendPushNotification(
        "New Login Detected!",
        "There was a successful login on your account. If this wasn't you, please reachout to us."
      );
      setIsError(true);
      setLoading(false);
      router.replace("/(tabs)/profile");
    } catch (error) {
      setFormMessage(error.message || 'An unexpected error occurred.');
      setMessageType('error');
      setLoading(false);
      setIsError(true);
    }
  };


  const handleCivicSignIn = async () => {
    setCivicLoading(true);
    // return;
    try {
      console.log("Before login", civicState.isLoading)
      await loginWithCivic();
      // router.replace("/(tabs)/profile");
    } catch (error) {
      Alert.alert(
        "Authentication Error",
        "Failed to sign in with Civic Auth. Please try again.",
        [{ text: "OK" }],
      );
    } finally {
      console.log("After login", civicState.isLoading)
      setCivicLoading(false);
    }
  };

  const sanitizeemail = (value) => {
    return value.replace(/[+\s]/g, ''); // Remove spaces and '+' signs
  };

  // if (civicState.isAuthenticated && civicState.user) {
  //   return <Redirect href="/(tabs)/profile" />;
  // }

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      {/* <ScrollView style={{ flex: 1, backgroundColor: 'red' }}> */}
        <KeyboardAvoidingView 
          behavior={Platform.OS === "ios" ? "padding" : "height"} 
          keyboardVerticalOffset={Platform.OS === "ios" ? 100 : 0} 
          style={{ flex: 1 }}
        >
          <ScrollView 
            contentContainerStyle={styles.container} 
            showsVerticalScrollIndicator={false}
          >
            
            <View style={styles.formBody}>
              
              <Text style={styles.formTitle}>Login</Text>
              <ErrorMessage
                formMessage={formMessage}
                isError={isError}
                messageType={messageType}
                onDismiss={() => setIsError(false)} // Reset error state when dismissed
              />
              <View style={styles.inputBox}>
                <TextInput
                  value={email}
                  onChangeText={(text) => setEmail(sanitizeemail(text))}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  placeholder="Email address"
                  placeholderTextColor={COLORS.gray}
                  style={[styles.input, formFieldErrors?.email ? styles.inputError : '']}
                  onBlur={() => handleBlur('email')}
                  />
                <Text style={styles.inputFieldErrorText}>{formFieldErrors?.email ? formFieldErrors.email : ""}</Text>
              </View>
              <View style={styles.inputBox}>
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry={!showPassword}
                  placeholder="Enter password"
                  placeholderTextColor={COLORS.gray}
                  style={[styles.input, formFieldErrors?.password ? styles.inputError : '']}
                  onBlur={() => handleBlur('password')}
                  />
                <Pressable onPress={ () => {setShowPassword(prevState => !prevState)} } style={styles.showPasswordIconBox} >
                  <Ionicons name={showPassword ? "eye-off" : "eye"} style={styles.showPasswordIcon} />
                </Pressable>
                <Text style={styles.inputFieldErrorText}>{formFieldErrors?.password ? formFieldErrors.password : ""}</Text>
              </View>
              <Text onPress={() => router.push("profile/auth/recoverPassword")} style={styles.forgotPasswordLink}>
                Forgot password?
              </Text>
            </View>
            <View style={styles.formBtnSection}>
              <LottieView
                source={require('../../../../assets/loaders/loader.json')}
                autoPlay
                loop
                style={[styles.loaderIcon, loading ? { display: 'flex' } : { display: 'none' }]}
                speed={4}
              />
              <Pressable
                onPress={handleLogin}
                style={({ pressed }) => [
                  styles.formBtn,
                  pressed && styles.formBtnPressed,
                ]}
                >
                {/* <Ionicons name="enter" style={styles.formBtnIcon} /> */}
                <Text style={styles.formBtnText}>Login</Text>
              </Pressable>
            </View>
            <View style={styles.footerSection}>
              <Text style={styles.footerText}>
                Already have an account?
              </Text>
              <Text onPress={() => router.replace("profile/auth/signup")} style={styles.footerLink}>
                Create account
              </Text>
            </View>
            <View style={styles.line}>
              <View style={styles.lineSegment} />
              <Text style={styles.lineText}>OR</Text>
              <View style={styles.lineSegment} />
            </View>
            <Text style={styles.orLoginText}>Or Login with Google</Text>
            {
              civicLoading ? 
                <LottieView
                  source={require('../../../../assets/loaders/loader.json')}
                  autoPlay
                  loop
                  style={[styles.loaderIcon, civicLoading ? { display: 'flex' } : { display: 'none' }]}
                  speed={4}
                /> :
                <CivicAuthBtn
                  style={({ pressed }) => [styles.googleBtn, pressed && styles.googleBtnPressed]}
                  handleSignIn={handleCivicSignIn}
                  // onAuthSuccess={() => console.log("Signed in!")}
                />
            }
          </ScrollView>
        </KeyboardAvoidingView>
      {/* </ScrollView> */}
      {/* <View style={styles.googleBtnImageBox}>
                <Image
                  source={require('../../../../assets/icons/google.png')}
                  style={styles.googleBtnIcon}
                  />
                  </View> */}
                {/* 
              </CivicAuthBtn>; */}
              {/* <Pressable
                style={({ pressed }) => [styles.googleBtn, pressed && styles.googleBtnPressed]}
                disabled={!googleRequest}
                onPress={() => googlePromptAsync()}
              >
                <View style={styles.googleBtnImageBox}>
                  <Image
                    source={require('../../../../assets/icons/google.png')}
                    style={styles.googleBtnIcon}
                  />
                </View>
                <Text style={styles.googleBtnText}>Sign in with Google</Text>
              </Pressable> */}

              {/* <Pressable
                style={({ pressed }) => [styles.googleBtn, pressed && styles.googleBtnPressed]} // reuse Google styles
                onPress={() => router.push('/profile/auth/civicAuth')}
              >
                <View style={styles.googleBtnImageBox}>
                  <Image
                    source={require('../../../../assets/icon.png')} // Replace with your civic icon
                    style={styles.googleBtnIcon}
                  />
                </View>
                <Text style={styles.googleBtnText}>Sign in with Civic</Text>
              </Pressable> */}
              
              {/* <Pressable
                style={({ pressed }) => [styles.facebookBtn, pressed && styles.facebookBtnPressed]}
                disabled={!facebookRequest}
                onPress={() => facebookPromptAsync()}
              >
                <View style={styles.facebookBtnImageBox}>
                  <Image
                    source={require('../../../../assets/icons/facebook.png')}
                    style={styles.googleBtnIcon}
                  />
                </View>
                <Text style={styles.googleBtnText}>Login with Facebook</Text>
              </Pressable> */}
    </TouchableWithoutFeedback>
  );
}

export default LoginScreen