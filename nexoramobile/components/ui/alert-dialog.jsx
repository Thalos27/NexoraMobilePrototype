import React, { useState } from "react";
import {
  View,
  Text,
  Modal,
  Pressable,
  StyleSheet,
  TouchableOpacity,
} from "react-native";

/* =======================
   ALERT DIALOG ROOT
======================= */
export function AlertDialog({ visible, onDismiss, children }) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onDismiss}
    >
      <View style={styles.overlay}>
        <View style={styles.content}>{children}</View>
      </View>
    </Modal>
  );
}

/* =======================
   ALERT DIALOG TRIGGER
======================= */
export function AlertDialogTrigger({ onPress, children }) {
  return <Pressable onPress={onPress}>{children}</Pressable>;
}

/* =======================
   ALERT DIALOG HEADER
======================= */
export function AlertDialogHeader({ children }) {
  return <View style={styles.header}>{children}</View>;
}

/* =======================
   ALERT DIALOG FOOTER
======================= */
export function AlertDialogFooter({ children }) {
  return <View style={styles.footer}>{children}</View>;
}

/* =======================
   ALERT DIALOG TITLE
======================= */
export function AlertDialogTitle({ children }) {
  return <Text style={styles.title}>{children}</Text>;
}

/* =======================
   ALERT DIALOG DESCRIPTION
======================= */
export function AlertDialogDescription({ children }) {
  return <Text style={styles.description}>{children}</Text>;
}

/* =======================
   ALERT DIALOG ACTION
======================= */
export function AlertDialogAction({ onPress, children }) {
  return (
    <TouchableOpacity style={styles.actionButton} onPress={onPress}>
      <Text style={styles.actionText}>{children}</Text>
    </TouchableOpacity>
  );
}

/* =======================
   ALERT DIALOG CANCEL
======================= */
export function AlertDialogCancel({ onPress, children }) {
  return (
    <TouchableOpacity style={styles.cancelButton} onPress={onPress}>
      <Text style={styles.cancelText}>{children}</Text>
    </TouchableOpacity>
  );
}

/* =======================
   STYLES
======================= */
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    width: "90%",
    maxWidth: 400,
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 5,
  },
  header: {
    marginBottom: 12,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    color: "#555",
  },
  actionButton: {
    backgroundColor: "#1f2937",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
    marginLeft: 8,
  },
  actionText: {
    color: "white",
    fontWeight: "500",
  },
  cancelButton: {
    backgroundColor: "transparent",
    borderWidth: 1,
    borderColor: "#1f2937",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 6,
  },
  cancelText: {
    color: "#1f2937",
    fontWeight: "500",
  },
});
