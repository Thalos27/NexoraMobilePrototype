import React from "react";
import { View, StyleSheet, Platform } from "react-native";
import { Slider as NativeSlider } from "@miblanchard/react-native-slider";

export function Slider({
  value,
  defaultValue,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
  style,
}) {
  // Radix logic for initial values (supports single value or range array)
  const initialValue = value ?? defaultValue ?? [min, max];

  return (
    <View style={[styles.container, style, disabled && styles.disabled]}>
      <NativeSlider
        value={initialValue}
        onValueChange={onValueChange}
        minimumValue={min}
        maximumValue={max}
        step={step}
        disabled={disabled}
        
        // Track & Range Styling
        trackStyle={styles.track}
        minimumTrackTintColor="#dc2626" // bg-primary (Nexora Red)
        maximumTrackTintColor="#e5e7eb" // bg-muted
        
        // Thumb Styling
        renderThumbComponent={() => <View style={styles.thumb} />}
        thumbTouchSize={{ width: 40, height: 40 }} // Accessibility: larger hit area
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    height: 40,
    justifyContent: "center",
  },
  track: {
    height: 4, // h-4
    borderRadius: 2,
  },
  thumb: {
    width: 16, // size-4
    height: 16,
    borderRadius: 8,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dc2626", // border-primary
    // shadow-sm equivalent
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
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