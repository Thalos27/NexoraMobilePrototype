import React, { useEffect, useRef } from "react";
import { 
  Pressable, 
  Animated, 
  StyleSheet, 
  Platform 
} from "react-native";

export function Switch({ checked, onCheckedChange, disabled = false, style }) {
  // Animation value for the thumb movement
  const animatedValue = useRef(new Animated.Value(checked ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: checked ? 1 : 0,
      duration: 200,
      useNativeDriver: false, // Color and position don't support native driver easily
    }).start();
  }, [checked]);

  // Interpolate the background color
  const backgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["#374151", "#dc2626"], // unchecked (gray-700) to checked (Nexora red)
  });

  // Interpolate thumb position
  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 14], // Matches your h-[1.15rem] w-8 dimensions
  });

  return (
    <Pressable
      disabled={disabled}
      onPress={() => onCheckedChange(!checked)}
      style={({ pressed }) => [
        styles.switchBase,
        disabled && styles.disabled,
        style,
        pressed && { opacity: 0.8 }
      ]}
    >
      <Animated.View style={[styles.track, { backgroundColor }]}>
        <Animated.View 
          style={[
            styles.thumb, 
            { transform: [{ translateX }] }
          ]} 
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  switchBase: {
    width: 32, // w-8
    height: 18.4, // 1.15rem
    justifyContent: "center",
  },
  track: {
    width: "100%",
    height: "100%",
    borderRadius: 999,
    justifyContent: "center",
  },
  thumb: {
    width: 16, // size-4
    height: 16,
    borderRadius: 8,
    backgroundColor: "#ffffff",
    // Shadow for the thumb
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.2,
        shadowRadius: 1,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  disabled: {
    opacity: 0.5,
  },
});