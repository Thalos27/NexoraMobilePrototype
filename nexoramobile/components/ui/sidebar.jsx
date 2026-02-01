import React, { createContext, useContext, useState, useMemo } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Modal, Animated, ScrollView } from "react-native";
import { PanelLeft } from "lucide-react-native";

// 1. Sidebar Context
const SidebarContext = createContext(null);

export function SidebarProvider({ children, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  const [openMobile, setOpenMobile] = useState(false);

  const value = useMemo(() => ({
    open,
    setOpen,
    openMobile,
    setOpenMobile,
    toggleSidebar: () => setOpen(!open),
  }), [open, openMobile]);

  return (
    <SidebarContext.Provider value={value}>
      <View style={styles.wrapper}>{children}</View>
    </SidebarContext.Provider>
  );
}

export const useSidebar = () => useContext(SidebarContext);

// 2. Sidebar Component (The Drawer)
export function Sidebar({ children }) {
  const { open, openMobile, setOpenMobile } = useSidebar();

  // Mobile Implementation using a Modal
  return (
    <Modal
      transparent
      visible={openMobile}
      animationType="fade"
      onRequestClose={() => setOpenMobile(false)}
    >
      <TouchableOpacity 
        style={styles.overlay} 
        activeOpacity={1} 
        onPress={() => setOpenMobile(false)} 
      />
      <View style={[styles.sidebarContainer, { width: '80%' }]}>
        <SafeAreaView style={{ flex: 1 }}>
          {children}
        </SafeAreaView>
      </View>
    </Modal>
  );
}

// 3. Sidebar Trigger
export function SidebarTrigger() {
  const { setOpenMobile } = useSidebar();
  return (
    <TouchableOpacity onPress={() => setOpenMobile(true)} style={styles.trigger}>
      <PanelLeft size={24} color="#1f2937" />
    </TouchableOpacity>
  );
}

// 4. Sidebar Content Components
export function SidebarHeader({ children }) {
  return <View style={styles.header}>{children}</View>;
}

export function SidebarContent({ children }) {
  return <ScrollView style={styles.content}>{children}</ScrollView>;
}

export function SidebarGroup({ children, label }) {
  return (
    <View style={styles.group}>
      {label && <Text style={styles.groupLabel}>{label}</Text>}
      <View>{children}</View>
    </View>
  );
}

export function SidebarMenuButton({ icon: Icon, label, isActive, onPress }) {
  return (
    <TouchableOpacity 
      onPress={onPress}
      style={[styles.menuButton, isActive && styles.menuButtonActive]}
    >
      {Icon && <Icon size={20} color={isActive ? "#dc2626" : "#6b7280"} />}
      <Text style={[styles.menuLabel, isActive && styles.menuLabelActive]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: { flex: 1, backgroundColor: "#fff" },
  overlay: { 
    ...StyleSheet.absoluteFillObject, 
    backgroundColor: 'rgba(0,0,0,0.5)' 
  },
  sidebarContainer: {
    height: '100%',
    backgroundColor: '#f9fafb',
    borderRightWidth: 1,
    borderRightColor: '#e5e7eb',
    padding: 16,
  },
  trigger: { padding: 10 },
  header: { marginBottom: 20 },
  content: { flex: 1 },
  group: { marginBottom: 24 },
  groupLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#9ca3af',
    textTransform: 'uppercase',
    marginBottom: 8,
    paddingLeft: 12,
  },
  menuButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
    gap: 12,
  },
  menuButtonActive: { backgroundColor: '#fee2e2' },
  menuLabel: { fontSize: 15, color: '#4b5563' },
  menuLabelActive: { color: '#dc2626', fontWeight: '600' },
});