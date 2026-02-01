import React, { useState } from "react";
import { 
  View, 
  Text, 
  ScrollView, 
  StyleSheet, 
  TouchableOpacity, 
  Dimensions 
} from "react-native";
import { Users, BookOpen, Clock, CheckCircle } from "lucide-react-native";

// --- Mini UI Components ---
const Card = ({ children, style }) => (
  <View style={[styles.card, style]}>{children}</View>
);

const ProgressBar = ({ value }) => (
  <View style={styles.progressBase}>
    <View style={[styles.progressFill, { width: `${value}%` }]} />
  </View>
);

// FIX 1: Renamed to TeacherDashboard to match your App.js imports
export function TeacherDashboard() {
  const [date, setDate] = useState(new Date());

  const classes = [
    { id: 1, name: "Advanced Mathematics", students: 28, average: 82 },
    { id: 2, name: "Physics 101", students: 32, average: 75 },
    { id: 3, name: "Chemistry Lab", students: 15, average: 90 },
  ];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      {/* Welcome Section */}
      <View style={styles.header}>
        {/* FIX 2: Replaced <h1> with <Text style={styles.title}> */}
        <Text style={styles.title}>Teacher Control Panel</Text>
        <Text style={styles.subtitle}>Overview of your active classes.</Text>
      </View>

      {/* Stats Cards (2x2 Grid) */}
      <View style={styles.statsGrid}>
        <StatCard title="Total Students" value="75" icon={<Users size={18} color="#6b7280" />} label="Across 3 classes" />
        <StatCard title="Assignments" value="12" icon={<BookOpen size={18} color="#6b7280" />} label="To grade" />
        <StatCard title="Office Hours" value="4h" icon={<Clock size={18} color="#6b7280" />} label="This week" />
        <StatCard title="Attendance" value="94%" icon={<CheckCircle size={18} color="#6b7280" />} label="Average" />
      </View>

      {/* Class Performance Section */}
      <Card style={styles.sectionCard}>
        <Text style={styles.sectionTitle}>Class Performance</Text>
        {classes.map((cls) => (
          <View key={cls.id} style={styles.courseItem}>
            <View style={styles.rowBetween}>
              <Text style={styles.courseName}>{cls.name}</Text>
              <Text style={styles.coursePercent}>{cls.average}% Avg</Text>
            </View>
            <ProgressBar value={cls.average} />
          </View>
        ))}
      </Card>
    </ScrollView>
  );
}

const StatCard = ({ title, value, icon, label }) => (
  <Card style={styles.statCard}>
    <View style={styles.rowBetween}>
      <Text style={styles.statTitle}>{title}</Text>
      {icon}
    </View>
    <Text style={styles.statValue}>{value}</Text>
    <Text style={styles.statLabel}>{label}</Text>
  </Card>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },
  content: { padding: 20 },
  header: { marginBottom: 24 },
  title: { fontSize: 24, fontWeight: "bold", color: "#111827", marginBottom: 4 },
  subtitle: { fontSize: 14, color: "#6b7280" },
  statsGrid: { flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" },
  statCard: { width: "48%", marginBottom: 15, padding: 12 },
  statTitle: { fontSize: 12, fontWeight: "500", color: "#6b7280" },
  statValue: { fontSize: 20, fontWeight: "bold", marginVertical: 4 },
  statLabel: { fontSize: 10, color: "#9ca3af" },
  card: { backgroundColor: "#fff", borderRadius: 12, padding: 16, elevation: 2, shadowColor: "#000", shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.1, shadowRadius: 2 },
  sectionCard: { marginTop: 10 },
  sectionTitle: { fontSize: 18, fontWeight: "700", marginBottom: 15 },
  courseItem: { marginBottom: 15 },
  courseName: { fontSize: 14, fontWeight: "500", color: "#374151" },
  coursePercent: { fontSize: 12, color: "#6b7280" },
  progressBase: { height: 8, backgroundColor: "#e5e7eb", borderRadius: 4, marginTop: 6 },
  progressFill: { height: 8, backgroundColor: "#dc2626", borderRadius: 4 },
  rowBetween: { flexDirection: "row", justifyContent: "space-between", alignItems: "center" }
});