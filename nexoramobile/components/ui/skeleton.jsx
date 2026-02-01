import React, { useEffect, useRef } from 'react';
import { Animated, StyleSheet, View } from 'react-native';

export function Skeleton({ style, ...props }) {
  // Animation value for the pulse effect
  const pulseAnim = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    // Create a looping pulse animation
    const pulse = Animated.sequence([
      Animated.timing(pulseAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(pulseAnim, {
        toValue: 0.3,
        duration: 800,
        useNativeDriver: true,
      }),
    ]);

    Animated.loop(pulse).start();
  }, [pulseAnim]);

  return (
    <Animated.View
      style={[
        styles.skeleton,
        { opacity: pulseAnim },
        style, // This allows you to pass width/height like a div
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  skeleton: {
    backgroundColor: '#e5e7eb', // bg-accent equivalent
    borderRadius: 6, // rounded-md
  },
});