import React, { useState } from "react";
import { Pressable, Text, StyleSheet, View } from "react-native";

export function Toggle({ 
  children, 
  pressed, 
  onPressedChange, 
  variant = "default", 
  size = "default",
  disabled = false 
}) {
  // Use internal state if pressed is not controlled from parent
  const [internalPressed, setInternalPressed] = useState(false);
  const isPressed = pressed !== undefined ? pressed : internalPressed;

  const handlePress = () => {
    if (disabled) return;
    const nextState = !isPressed;
    if (onPressedChange) onPressedChange(nextState);
    setInternalPressed(nextState);
  };

  // Determine styles based on variant and size
  const containerStyle = [
    styles.base,
    styles[`variant_${variant}`],
    styles[`size_${size}`],
    isPressed && styles.pressedState,
    disabled && styles.disabled
  ];

  const textStyle = [
    styles.textBase,
    isPressed && styles.textPressed
  ];

  return (
    <Pressable 
      onPress={handlePress} 
      style={({ pressed: isFingerDown }) => [
        containerStyle,
        isFingerDown && { opacity: 0.7 } // Simple hover/active feedback
      ]}
      disabled={disabled}
    >
      <View style={styles.content}>
        {/* We assume children might be an icon or text */}
        {typeof children === 'string' ? (
          <Text style={textStyle}>{children}</Text>
        ) : (
          children
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "transparent",
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  // Variants
  variant_default: {
    backgroundColor: "transparent",
  },
  variant_outline: {
    borderColor: "#e5e7eb", // border-input
    backgroundColor: "transparent",
  },
  // Sizes
  size_default: { height: 36, paddingHorizontal: 8, minWidth: 36 },
  size_sm: { height: 32, paddingHorizontal: 6, minWidth: 32 },
  size_lg: { height: 40, paddingHorizontal: 10, minWidth: 40 },
  // States
  pressedState: {
    backgroundColor: "#f3f4f6", // bg-accent
  },
  disabled: {
    opacity: 0.5,
  },
  textBase: {
    fontSize: 14,
    fontWeight: "500",
    color: "#1f2937",
  },
  textPressed: {
    color: "#111827", // text-accent-foreground
  },
});