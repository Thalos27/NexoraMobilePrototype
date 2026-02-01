import React from 'react';
import { 
  StyleSheet, View, Text, ScrollView, TouchableOpacity, 
  SafeAreaView, Platform, StatusBar 
} from 'react-native';
import { Users, BookOpen, Activity, UserPlus, Crown, GraduationCap, UserCircle } from "lucide-react-native";

export function AdminDashboard() {
  const systemMetrics = [
    { id: 1, label: "Users", value: "1,247", icon: Users },
    { id: 2, label: "Courses", value: "45", icon: BookOpen },
    { id: 3, label: "Uptime", value: "99.8%", icon: Activity },
    { id: 4, label: "Growth", value: "+156", icon: UserPlus },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />
      <ScrollView 
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Admin Panel</Text>
          <Text style={styles.subtitle}>System Overview</Text>
        </View>

        {/* The Universal Grid */}
        <View style={styles.metricsGrid}>
          {systemMetrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <View key={metric.id} style={styles.metricCardWrapper}>
                <View style={styles.metricCard}>
                  <Icon size={20} color="#dc2626" />
                  <Text style={styles.metricValue} numberOfLines={1} adjustsFontSizeToFit>
                    {metric.value}
                  </Text>
                  <Text style={styles.metricLabel}>{metric.label}</Text>
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>User Management</Text>
        </View>

        {/* User Rows - Using Flex to prevent squashing */}
        <View style={styles.listCard}>
          {[1, 2, 3].map((_, i) => (
            <View key={i} style={styles.userRow}>
              <View style={styles.userInfo}>
                <UserCircle size={24} color="#6B7280" />
                <View style={styles.userText}>
                  <Text style={styles.userName}>Sample User</Text>
                  <Text style={styles.userEmail}>user@nexora.edu</Text>
                </View>
              </View>
              <View style={styles.statusBadge}>
                <Text style={styles.statusText}>ACTIVE</Text>
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    backgroundColor: '#F9FAFB' 
  },
  scrollContent: { 
    padding: '4%' // Use percentages for padding so it scales
  },
  header: { 
    marginBottom: 20 
  },
  title: { 
    fontSize: 28, 
    fontWeight: '800', 
    color: '#111827' 
  },
  subtitle: { 
    fontSize: 16, 
    color: '#6B7280' 
  },
  metricsGrid: { 
    flexDirection: 'row', 
    flexWrap: 'wrap', 
    marginHorizontal: '-2%' // Counteracts the wrapper padding
  },
  metricCardWrapper: { 
    width: '50%', // Exactly half the screen
    padding: '2%'  // Creates the "gap" visually
  },
  metricCard: { 
    backgroundColor: 'white', 
    padding: 15, 
    borderRadius: 16,
    // Use aspectRatio to keep cards from getting "long" on big tablets
    aspectRatio: 1.1, 
    justifyContent: 'center',
    ...Platform.select({
      ios: { shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
      android: { elevation: 3 }
    })
  },
  metricValue: { 
    fontSize: 22, 
    fontWeight: 'bold', 
    color: '#111827', 
    marginTop: 8 
  },
  metricLabel: { 
    fontSize: 12, 
    color: '#6B7280' 
  },
  listCard: { 
    backgroundColor: 'white', 
    borderRadius: 16, 
    overflow: 'hidden' 
  },
  userRow: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6'
  },
  userInfo: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    flex: 1 
  },
  userText: { 
    marginLeft: 10,
    flex: 1 // Important: lets text shrink if name is too long
  },
  userName: { fontWeight: '600' },
  userEmail: { fontSize: 12, color: '#6B7280' },
  statusBadge: { 
    backgroundColor: '#DEF7EC', 
    paddingHorizontal: 8, 
    paddingVertical: 4, 
    borderRadius: 6 
  },
  statusText: { fontSize: 10, fontWeight: 'bold', color: '#03543F' },
  sectionHeader: { marginVertical: 15 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold' }
});