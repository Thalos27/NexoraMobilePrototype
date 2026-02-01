import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import Icon from "react-native-vector-icons/Feather"; // Use Feather for ChevronRight / MoreHorizontal

/* =======================
   BREADCRUMB ROOT
======================= */
export function Breadcrumb({ style, children, ...props }) {
  return (
    <View
      accessibilityRole="navigation"
      accessibilityLabel="breadcrumb"
      style={[styles.breadcrumb, style]}
      {...props}
    >
      {children}
    </View>
  );
}

/* =======================
   BREADCRUMB LIST
======================= */
export function BreadcrumbList({ style, children, ...props }) {
  return (
    <View style={[styles.list, style]} {...props}>
      {children}
    </View>
  );
}

/* =======================
   BREADCRUMB ITEM
======================= */
export function BreadcrumbItem({ style, children, ...props }) {
  return (
    <View style={[styles.item, style]} {...props}>
      {children}
    </View>
  );
}

/* =======================
   BREADCRUMB LINK
======================= */
export function BreadcrumbLink({ onPress, children, style, textStyle, ...props }) {
  return (
    <TouchableOpacity onPress={onPress} {...props}>
      <Text style={[styles.link, textStyle]}>{children}</Text>
    </TouchableOpacity>
  );
}

/* =======================
   BREADCRUMB PAGE (current)
======================= */
export function BreadcrumbPage({ children, style, textStyle, ...props }) {
  return (
    <Text
      accessibilityRole="link"
      accessibilityState={{ disabled: true, selected: true }}
      style={[styles.page, textStyle, style]}
      {...props}
    >
      {children}
    </Text>
  );
}

/* =======================
   BREADCRUMB SEPARATOR
======================= */
export function BreadcrumbSeparator({ children, style, ...props }) {
  return (
    <View style={[styles.separator, style]} {...props}>
      {children ?? <Icon name="chevron-right" size={16} />}
    </View>
  );
}

/* =======================
   BREADCRUMB ELLIPSIS
======================= */
export function BreadcrumbEllipsis({ style, ...props }) {
  return (
    <View style={[styles.ellipsis, style]} {...props}>
      <Icon name="more-horizontal" size={16} />
      <Text style={styles.srOnly}>More</Text>
    </View>
  );
}

/* =======================
   STYLES
======================= */
const styles = StyleSheet.create({
  breadcrumb: {
    flexDirection: "row",
  },
  list: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 4, // spacing between items
  },
  item: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  link: {
    color: "#111827",
    fontSize: 14,
  },
  page: {
    fontSize: 14,
    fontWeight: "500",
    color: "#111827",
  },
  separator: {
    marginHorizontal: 4,
    justifyContent: "center",
    alignItems: "center",
  },
  ellipsis: {
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 4,
  },
  srOnly: {
    position: "absolute",
    width: 1,
    height: 1,
    overflow: "hidden",
  },
});
