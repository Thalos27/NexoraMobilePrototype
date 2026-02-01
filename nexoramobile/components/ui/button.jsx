import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

const Button = ({ 
  onPress, 
  children, 
  variant = 'default', 
  size = 'default', 
  disabled = false,
  style, 
  textStyle 
}) => {
  
  // Combine base styles with variant and size styles
  const buttonStyles = [
    styles.base,
    styles[variant],
    styles[`size_${size}`],
    disabled && styles.disabled,
    style
  ];

  const labelStyles = [
    styles.textBase,
    styles[`text_${variant}`],
    styles[`textSize_${size}`],
    textStyle
  ];

  return (
    <TouchableOpacity 
      onPress={onPress} 
      disabled={disabled}
      activeOpacity={0.7}
      style={buttonStyles}
    >
      <Text style={labelStyles}>
        {children}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  // Base Styles
  base: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 8,
    gap: 8,
  },
  textBase: {
    fontSize: 14,
    fontWeight: '500',
  },
  disabled: {
    opacity: 0.5,
  },

  // Variants
  default: {
    backgroundColor: '#007AFF', // Primary color
  },
  destructive: {
    backgroundColor: '#FF3B30',
  },
  outline: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  secondary: {
    backgroundColor: '#E5E5EA',
  },
  ghost: {
    backgroundColor: 'transparent',
  },

  // Text Colors per Variant
  text_default: { color: '#FFFFFF' },
  text_destructive: { color: '#FFFFFF' },
  text_outline: { color: '#000000' },
  text_secondary: { color: '#000000' },
  text_ghost: { color: '#007AFF' },

  // Sizes
  size_default: { height: 40, px: 16, paddingHorizontal: 16 },
  size_sm: { height: 32, paddingHorizontal: 12 },
  size_lg: { height: 48, paddingHorizontal: 24 },
  
  textSize_default: { fontSize: 14 },
  textSize_sm: { fontSize: 12 },
  textSize_lg: { fontSize: 16 },
});

export default Button;