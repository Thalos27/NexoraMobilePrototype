import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Modal, 
  StyleSheet, 
  Dimensions 
} from 'react-native';

export function Tooltip({ children, content }) {
  const [visible, setVisible] = useState(false);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const triggerRef = useRef(null);

  const handlePress = () => {
    // Measure where the button is on the screen to position the tooltip
    triggerRef.current?.measure((fx, fy, width, height, px, py) => {
      setCoords({
        x: px + width / 2, // Center horizontally
        y: py - 10,        // Position above the trigger
      });
      setVisible(true);
    });
  };

  return (
    <View>
      {/* Tooltip Trigger */}
      <TouchableOpacity 
        ref={triggerRef}
        onPress={handlePress} 
        activeOpacity={0.7}
      >
        {children}
      </TouchableOpacity>

      {/* Tooltip Content (The Portal Equivalent) */}
      <Modal
        transparent
        visible={visible}
        animationType="fade"
        onRequestClose={() => setVisible(false)}
      >
        <TouchableOpacity 
          style={styles.overlay} 
          activeOpacity={1} 
          onPress={() => setVisible(false)}
        >
          <View style={[styles.content, { top: coords.y, left: coords.x }]}>
            <Text style={styles.text}>{content}</Text>
            {/* The Arrow */}
            <View style={styles.arrow} />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  content: {
    position: 'absolute',
    backgroundColor: '#1f2937', // bg-primary
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    transform: [{ translateX: -50 }, { translateY: -40 }], // Center and offset up
    zIndex: 50,
    minWidth: 50,
    alignItems: 'center',
  },
  text: {
    color: '#ffffff', // text-primary-foreground
    fontSize: 12,
    textAlign: 'center',
  },
  arrow: {
    position: 'absolute',
    bottom: -5,
    width: 10,
    height: 10,
    backgroundColor: '#1f2937',
    transform: [{ rotate: '45deg' }],
  }
});