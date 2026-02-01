import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, Platform } from "react-native";
import { Bell, MessageSquare, User } from "lucide-react-native";

const Badge = ({ children }) => (
  <View style={styles.badge}>
    <Text style={styles.badgeText}>{children}</Text>
  </View>
);

export function Topbar({ userName, onProfile, onNotifications, onMessages }) {
  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <Image 
          source={{ uri: 'https://figma-asset-placeholder.com/logo.png' }} 
          style={styles.logo} 
        />
        <Text style={styles.logoText}>Nexora</Text>
      </View>

      <View style={styles.rightSection}>
        <TouchableOpacity onPress={onNotifications} style={styles.iconButton}>
          <Bell color="white" size={20} />
          <Badge>3</Badge>
        </TouchableOpacity>

        <TouchableOpacity onPress={onMessages} style={styles.iconButton}>
          <MessageSquare color="white" size={20} />
          <Badge>5</Badge>
        </TouchableOpacity>

        <TouchableOpacity onPress={onProfile} style={styles.avatarCircle}>
          <User color="white" size={20} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: Platform.OS === 'ios' ? 100 : 70,
    paddingTop: Platform.OS === 'ios' ? 40 : 0,
    backgroundColor: "#1f2937",
    borderBottomWidth: 1,
    borderBottomColor: "#374151",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between", // Fixed from 'between'
    paddingHorizontal: 16,
  },
  leftSection: { flexDirection: "row", alignItems: "center" },
  logo: { width: 32, height: 32, resizeMode: "contain" },
  logoText: { color: "white", fontSize: 20, fontWeight: "bold", marginLeft: 8 },
  rightSection: { flexDirection: "row", alignItems: "center", marginLeft: 'auto' },
  iconButton: { padding: 8, marginHorizontal: 4, position: "relative" },
  badge: { position: "absolute", top: 2, right: 2, backgroundColor: "#dc2626", borderRadius: 10, width: 18, height: 18, justifyContent: "center", alignItems: "center" },
  badgeText: { color: "white", fontSize: 10, fontWeight: "bold" },
  avatarCircle: { width: 32, height: 32, borderRadius: 16, backgroundColor: "#dc2626", justifyContent: "center", alignItems: "center", marginLeft: 8 },
});