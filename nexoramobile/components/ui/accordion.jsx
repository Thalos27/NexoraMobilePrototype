import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Pressable,
  Animated,
  StyleSheet,
} from "react-native";

/* =======================
   ACCORDION ROOT
======================= */
export function Accordion({ children }) {
  return <View style={styles.container}>{children}</View>;
}

/* =======================
   ACCORDION ITEM
======================= */
export function AccordionItem({ title, children }) {
  const [open, setOpen] = useState(false);
  const animatedHeight = useRef(new Animated.Value(0)).current;
  const contentHeight = useRef(0);

  const toggle = () => {
    Animated.timing(animatedHeight, {
      toValue: open ? 0 : contentHeight.current,
      duration: 200,
      useNativeDriver: false,
    }).start();
    setOpen(!open);
  };

  const onLayout = (event) => {
    contentHeight.current = event.nativeEvent.layout.height;
    if (open) {
      animatedHeight.setValue(contentHeight.current);
    }
  };

  return (
    <View style={styles.item}>
      <Pressable style={styles.trigger} onPress={toggle}>
        <Text style={styles.title}>{title}</Text>
        <Animated.Text
          style={[
            styles.chevron,
            {
              transform: [{ rotate: open ? "180deg" : "0deg" }],
            },
          ]}
        >
          ⌄
        </Animated.Text>
      </Pressable>

      <Animated.View style={{ height: animatedHeight, overflow: "hidden" }}>
        <View style={styles.content} onLayout={onLayout}>
          {children}
        </View>
      </Animated.View>
    </View>
  );
}

/* =======================
   STYLES
======================= */
const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  item: {
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
  },
  trigger: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
  },
  title: {
    fontSize: 14,
    fontWeight: "500",
    color: "#111827",
  },
  chevron: {
    fontSize: 16,
    color: "#6b7280",
  },
  content: {
    paddingBottom: 16,
  },
});
