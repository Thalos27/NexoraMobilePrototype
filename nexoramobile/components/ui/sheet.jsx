import React, { useState, useEffect } from "react";
import {
  Modal,
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
  StyleSheet,
} from "react-native";
import { XIcon } from "lucide-react-native"; // or any React Native icon library

const { width, height } = Dimensions.get("window");

function Sheet({
  visible,
  onDismiss,
  side = "right",
  children,
  animationDuration = 300,
}) {
  const [showModal, setShowModal] = useState(visible);
  const slideAnim = React.useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (visible) {
      setShowModal(true);
      Animated.timing(slideAnim, {
        toValue: 1,
        duration: animationDuration,
        useNativeDriver: true,
      }).start();
    } else {
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: animationDuration,
        useNativeDriver: true,
      }).start(() => setShowModal(false));
    }
  }, [visible]);

  const getTransformStyle = () => {
    const translateMap = {
      right: slideAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [width, 0],
      }),
      left: slideAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [-width, 0],
      }),
      top: slideAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [-height, 0],
      }),
      bottom: slideAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [height, 0],
      }),
    };

    if (side === "left" || side === "right") return { transform: [{ translateX: translateMap[side] }] };
    return { transform: [{ translateY: translateMap[side] }] };
  };

  const sheetStyle = [
    styles.sheet,
    side === "left" || side === "right"
      ? { width: "75%", height: "100%", [side]: 0 }
      : { width: "100%", height: "50%", [side]: 0 },
    getTransformStyle(),
  ];

  if (!showModal) return null;

  return (
    <Modal transparent visible={showModal} animationType="none">
      <View style={styles.overlay}>
        <TouchableOpacity style={styles.overlay} activeOpacity={1} onPress={onDismiss} />
      </View>
      <Animated.View style={sheetStyle}>
        {children}
        <SheetClose onPress={onDismiss} />
      </Animated.View>
    </Modal>
  );
}

function SheetClose({ onPress }) {
  return (
    <TouchableOpacity
      onPress={onPress}
      style={styles.closeButton}
      accessible
      accessibilityLabel="Close sheet"
    >
      <XIcon size={24} color="#000" />
    </TouchableOpacity>
  );
}

function SheetHeader({ children, style }) {
  return <View style={[styles.header, style]}>{children}</View>;
}

function SheetFooter({ children, style }) {
  return <View style={[styles.footer, style]}>{children}</View>;
}

function SheetTitle({ children, style }) {
  return <Text style={[styles.title, style]}>{children}</Text>;
}

function SheetDescription({ children, style }) {
  return <Text style={[styles.description, style]}>{children}</Text>;
}

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    width: width,
    height: height,
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  sheet: {
    position: "absolute",
    backgroundColor: "#fff",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    padding: 16,
  },
  closeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    backgroundColor: "#eee",
    borderRadius: 16,
    padding: 4,
  },
  header: {
    marginBottom: 16,
  },
  footer: {
    marginTop: 16,
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
  description: {
    fontSize: 14,
    color: "#666",
  },
});

export {
  Sheet,
  SheetHeader,
  SheetFooter,
  SheetTitle,
  SheetDescription,
  SheetClose,
};
