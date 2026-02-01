import React, { createContext, useContext } from 'react';
import { View, StyleSheet } from 'react-native';
import { Toggle } from './toggle'; // The Toggle component we created earlier

const ToggleGroupContext = createContext({
  size: 'default',
  variant: 'default',
  value: null,
  onValueChange: () => {},
});

export function ToggleGroup({ 
  children, 
  value, 
  onValueChange, 
  variant = 'default', 
  size = 'default',
  style 
}) {
  return (
    <ToggleGroupContext.Provider value={{ variant, size, value, onValueChange }}>
      <View style={[styles.groupContainer, variant === 'outline' && styles.outlineShadow, style]}>
        {React.Children.map(children, (child, index) => {
          // We inject index-based styling to handle "first" and "last" rounding
          return React.cloneElement(child, {
            isFirst: index === 0,
            isLast: index === React.Children.count(children) - 1,
          });
        })}
      </View>
    </ToggleGroupContext.Provider>
  );
}

export function ToggleGroupItem({ value, children, isFirst, isLast, style, ...props }) {
  const context = useContext(ToggleGroupContext);
  
  const isPressed = context.value === value;

  const handlePress = () => {
    context.onValueChange(value);
  };

  // Border and Radius Logic for the "Grouped" look
  const groupItemStyle = [
    styles.itemBase,
    isFirst && styles.roundedLeft,
    isLast && styles.roundedRight,
    context.variant === 'outline' && !isFirst && styles.removeLeftBorder,
    style
  ];

  return (
    <Toggle
      {...props}
      variant={context.variant}
      size={context.size}
      pressed={isPressed}
      onPressedChange={handlePress}
      style={groupItemStyle}
    >
      {children}
    </Toggle>
  );
}

const styles = StyleSheet.create({
  groupContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    width: 'auto',
    alignSelf: 'flex-start',
    borderRadius: 6,
    overflow: 'hidden', // Ensures inner items don't bleed past rounded corners
  },
  outlineShadow: {
    // Basic shadow for outline variant
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  itemBase: {
    borderRadius: 0, // Reset default Toggle rounding
    flex: 0, 
  },
  roundedLeft: {
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
  },
  roundedRight: {
    borderTopRightRadius: 6,
    borderBottomRightRadius: 6,
  },
  removeLeftBorder: {
    borderLeftWidth: 0,
  }
});