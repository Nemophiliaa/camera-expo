import React, { useEffect, useRef } from 'react';
import { Animated, Text, View, StyleSheet } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';

SplashScreen.preventAutoHideAsync();

type Props = {
  onFinish?: () => void;
};

export default function AnimatedSplash({ onFinish }: Props) {
  const logoY = useRef(new Animated.Value(300)).current; 
  const textOpacity = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(logoY, {
      toValue: 0,
      duration: 1500,
      useNativeDriver: true,
    }).start(() => {
    
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 1000,
        delay: 500,
        useNativeDriver: true,
      }).start(() => {
        
        setTimeout(() => {
          SplashScreen.hideAsync();
          onFinish?.();
        }, 1000);
      });
    });
  }, []);

  return (
    <View style={styles.container}>
      <Animated.Image
        source={require('@/assets/images/camera-splash-icon.png')}
        style={[styles.logo, { transform: [{ translateY: logoY }] }]}
      />
      <Animated.Text style={[styles.text, { opacity: textOpacity }]}>
        Expo Camera
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000112', 
  },
  logo: {
    width: 200,
    height: 200,
    resizeMode: 'contain',
  },
  text: {
    fontSize: 28,
    fontFamily: 'Montserrat-Bold', 
    color: '#FFD301',
    marginTop: 20,
  },
});
