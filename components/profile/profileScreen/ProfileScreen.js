import React, { useContext, useState } from 'react';
import { View, Text, Image, Modal, useWindowDimensions, Linking } from 'react-native';
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withTiming,
  runOnJS,
} from "react-native-reanimated";
import styles from './ProfileScreen.style';
import { ScrollView, Pressable } from 'react-native-gesture-handler';
import {
  GestureHandlerRootView,
  PanGestureHandler,
} from "react-native-gesture-handler";
import Ionicons from '@expo/vector-icons/Ionicons';
import { COLORS } from '../../../constants';
import { AuthContext } from '../../../components/contexts/AuthContext';
import AccountSettings from '../accountSettings/AccountSettings';





const ProfileScreen = ({ isModalVisible, toggleModal }) => {
  const { width, height } = useWindowDimensions();
  const { user, logout } = useContext(AuthContext);
  const name = user.first_name + ' ' + user.last_name;

  const [level, setLevel] = useState(1);

  const getInitials = (name) => {
    if (!name) return '';
    const words = name.split(' ');
    const initials = words.slice(0, 2).map(word => word[0]).join('').toUpperCase();
    return initials;
  };

  const translateY = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ translateY: translateY.value }],
  }));

  const handleGesture = (event) => {
    const { translationY } = event.nativeEvent;
    if (translationY > 0) {
      translateY.value = translationY; // Drag only downward
    }
  };

  const handleGestureEnd = (event) => {
    const { translationY } = event.nativeEvent;
    if (translationY > 250) {
      translateY.value = withTiming(300, {}, () => {
        runOnJS(toggleModal)(); // Close modal when dragged down enough
      });
    } else {
      translateY.value = withTiming(0); // Reset to original position
    }
  };


  const increaseLevel = () => {
    if (level < 3) setLevel(level + 1);
    if (level === 3) setLevel(0);
  };

  const handlePress = (level) => {
    // Handle routing or page navigation
    console.log(`Navigate to milestone ${level}`);
    setCurrentLevel(level);
  };



  return (
    <View style={styles.container}>
      
      <View style={styles.profileDetailsContainer}>
        <View style={styles.profilePicSection}>
          <View style={styles.profilePicBox}>
            {<Image source={require('../../../assets/images/support-image.png')} style={styles.profileImage} resizeMode='cover' />
            ||
            <Text style={styles.profilePicText}>{getInitials(name)}</Text>
            }
          </View>
          <Text style={styles.profileName}>{user ? name : ""}</Text>
        </View>
      </View>

      <View style={styles.innerContainer}>
        <AccountSettings />
        <View style={styles.supportCard}>
          <View>
            <Text style={styles.supportCardSubTitle}>Follow us on</Text>
            <View style={styles.btnGroup}>
              <Pressable onPress={() => Linking.openURL('https://instagram.com/pilldrop')}>
                <Ionicons name="logo-instagram" style={styles.btnIcon} />
              </Pressable>
              <Pressable onPress={() => Linking.openURL('https://x.com/pilldrop')}>
                <Ionicons name="logo-twitter" style={styles.btnIcon} />
              </Pressable>
              <Pressable onPress={() => Linking.openURL('https://facebook.com/pilldrop')}>
                <Ionicons name="logo-facebook" style={styles.btnIcon} />
              </Pressable>
            </View>
            <Text style={styles.contactInfo}>pilldrop@gmail.com</Text>
            <Text style={styles.contactInfo}>08102123456</Text>
          </View>
          {/* <Image source={require('../../../assets/images/support-image.png')} style={styles.supportImage} /> */}
        </View>
      </View>
      

      <Modal
        visible={isModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={toggleModal}
      >
        <GestureHandlerRootView style={{ flex: 1 }}>
          {/* <Pressable style={styles.modalContainer}> */}
          <Pressable style={styles.modalContainer} onPress={toggleModal}>
            <PanGestureHandler
              onGestureEvent={handleGesture}
              onEnded={handleGestureEnd}
              activeOffsetY={[-10, 10]} // Ignore small vertical gestures to allow scrolling
            >
              <Animated.View style={[styles.modalContentWrapper, animatedStyle]}>
                <ScrollView
                  style={styles.modalContent}
                  contentContainerStyle={styles.scrollContent} 
                  showsVerticalScrollIndicator={false}
                >
                  <View style={styles.modalTitleBox}>
                    <Pressable onPress={toggleModal} style={styles.closeButton}>
                      <Ionicons name='chevron-back-outline' size={25} />
                    </Pressable>
                    <Text style={styles.modalTitle}>Account Settings</Text>
                  </View>

                  {/* <AccountSettings /> */}

                </ScrollView>
              </Animated.View>
            </PanGestureHandler>
          </Pressable>
        </GestureHandlerRootView>
      </Modal>

    </View>
  )
}

export default ProfileScreen