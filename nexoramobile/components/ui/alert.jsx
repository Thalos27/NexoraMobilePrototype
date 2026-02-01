import React from "react";
import { View, Text, StyleSheet } from "react-native";

/* =======================
   ALERT ROOT
======================= */
export function Alert({ variant = "default", children, style }) {
  const variantStyle =
    variant === "destructive" ? styles.destructive : styles.default;

  return <View style={[styles.container, variantStyle, style]}>{children}</View>;
}

/* =======================
   ALERT TITLE
======================= */
export function AlertTitle({ children, style }) {
  return <Text style={[styles.title, style]}>{children}</Text>;
}

/* =======================
   ALERT DESCRIPTION
======================= */
export function AlertDescription({ children, style }) {
  return <Text style={[styles.description, style]}>{children}</Text>;
}

/* =======================
   STYLES
======================= */
const styles = StyleSheet.create({
  container: {
    width: "100%",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#d1d5db", // default border color
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginVertical: 4,
  },
  default: {
    backgroundColor: "#f9fafb", // card background
    color: "#111827", // default text
  },
  destructive: {
    backgroundColor: "#fef2f2", // red background
    borderColor: "#fca5a5", // red border
    color: "#b91c1c", // red text
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: "#6b7280", // muted text
  },
});
