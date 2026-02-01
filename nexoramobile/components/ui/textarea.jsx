import React from "react";
import { TextInput, StyleSheet, Platform } from "react-native";

export function Textarea({ style, placeholder, ...props }) {
  return (
    <TextInput
      style={[styles.base, style]}
      placeholder={placeholder}
      placeholderTextColor="#9ca3af" // matches text-muted-foreground
      multiline={true}
      numberOfLines={4} // Initial visible lines
      textAlignVertical="top" // Ensures text starts at the top on Android
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  base: {
    width: '100%',
    minHeight: 80, // min-h-16 equivalent (usually ~80-100 units)
    borderRadius: 6,
    borderWidth: 1,
    borderColor: "#e5e7eb", // border-input
    backgroundColor: "#ffffff", // bg-input-background
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16, // Better for mobile touch targets
    color: "#1f2937",
    ...Platform.select({
      ios: {
        paddingTop: 8, // Specific padding for iOS multiline
      },
      android: {
        textAlignVertical: 'top', // Crucial for Android textareas
      },
    }),
  },
});