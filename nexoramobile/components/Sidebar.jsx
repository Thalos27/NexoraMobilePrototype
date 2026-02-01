import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { LayoutDashboard, BookOpen, FileText, Bell, User, LogOut, Settings, ShieldCheck } from 'lucide-react-native';

const navigationConfig = {
  student: [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'Courses', label: 'My Courses', icon: BookOpen },
    { id: 'Assignments', label: 'Assignments', icon: FileText },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ],
  teacher: [
    { id: 'dashboard', label: 'Teacher Panel', icon: LayoutDashboard },
    { id: 'MyClasses', label: 'My Classes', icon: BookOpen },
    { id: 'Grading', label: 'Grading', icon: FileText },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ],
  admin: [
    { id: 'dashboard', label: 'Admin Console', icon: ShieldCheck },
    { id: 'UserManagement', label: 'Users', icon: User },
    { id: 'Settings', label: 'System', icon: Settings },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ]
};

export function Sidebar({ role, currentPage, onNavigate, onLogout, userData }) {
  const menuItems = navigationConfig[role] || [];

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        <View style={styles.drawerHeader}>
          <View style={styles.drawerAvatar}>
            <User color="white" size={30} />
          </View>
          <Text style={styles.drawerName}>
            {userData?.firstName} {userData?.lastName}
          </Text>
          <Text style={styles.drawerRole}>{role?.toUpperCase()}</Text>
        </View>

        <View style={styles.drawerMenu}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentPage === item.id;
            return (
              <TouchableOpacity
                key={item.id}
                style={[styles.drawerItem, isActive && styles.drawerItemActive]}
                onPress={() => onNavigate(item.id)}
              >
                <Icon size={20} color={isActive ? "white" : "#9ca3af"} />
                <Text style={[styles.drawerLabel, isActive && styles.drawerLabelActive]}>
                  {item.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.drawerFooter}>
          <TouchableOpacity 
            style={styles.footerItem} 
            onPress={onLogout} // 3. The function is triggered here
          >
            <LogOut size={20} color="#f87171" />
            <Text style={[styles.footerLabel, { color: '#f87171' }]}>Logout</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1f2937', borderRightWidth: 1, borderRightColor: '#374151' },
  drawerHeader: { padding: 20, borderBottomWidth: 1, borderBottomColor: '#374151', alignItems: 'center' },
  drawerAvatar: { width: 60, height: 60, borderRadius: 30, backgroundColor: '#dc2626', justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  drawerName: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  drawerRole: { color: '#9ca3af', fontSize: 12 },
  drawerMenu: { flex: 1, padding: 12 },
  drawerItem: { flexDirection: 'row', alignItems: 'center', padding: 12, borderRadius: 8, marginBottom: 4 },
  drawerItemActive: { backgroundColor: '#dc2626' },
  drawerLabel: { color: '#d1d5db', marginLeft: 12, fontSize: 15 },
  drawerLabelActive: { color: 'white', fontWeight: 'bold' },
  drawerFooter: { padding: 12, borderTopWidth: 1, borderTopColor: '#374151' },
  footerItem: { flexDirection: 'row', alignItems: 'center', padding: 12 },
  footerLabel: { color: '#9ca3af', marginLeft: 12 },
});