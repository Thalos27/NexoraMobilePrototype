import React from "react";
import { View, Image, Text, StyleSheet } from "react-native";

/* =======================
   AVATAR ROOT
======================= */
export function Avatar({ size = 40, style, children, ...props }) {
  return (
    <View
      style={[styles.avatarRoot, { width: size, height: size }, style]}
      {...props}
    >
      {children}
    </View>
  );
}

/* =======================
   AVATAR IMAGE
======================= */
export function AvatarImage({ source, style, ...props }) {
  return (
    <Image
      source={source}
      style={[styles.avatarImage, style]}
      resizeMode="cover"
      {...props}
    />
  );
}

/* =======================
   AVATAR FALLBACK
======================= */
export function AvatarFallback({ text, style, textStyle, ...props }) {
  return (
    <View style={[styles.avatarFallback, style]} {...props}>
      <Text style={[styles.avatarFallbackText, textStyle]}>
        {text ? text.charAt(0).toUpperCase() : "?"}
      </Text>
    </View>
  );
}

/* =======================
   STYLES
======================= */
const styles = StyleSheet.create({
  avatarRoot: {
    borderRadius: 9999, // fully rounded
    overflow: "hidden",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f3f4f6", // default fallback background
  },
  avatarImage: {
    width: "100%",
    height: "100%",
  },
  avatarFallback: {
    width: "100%",
    height: "100%",
    backgroundColor: "#d1d5db", // muted gray
    justifyContent: "center",
    alignItems: "center",
  },
  avatarFallbackText: {
    color: "#374151", // dark gray
    fontWeight: "600",
    fontSize: 16,
  },
});
